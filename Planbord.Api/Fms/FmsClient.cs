using System.Net.Http.Json;
using Microsoft.Extensions.Options;

namespace Planbord.Api.Fms;

/// Talks to the real TrustTrack API (Fms:Mode=live). The key only ever lives in the query string of outgoing requests.
public class FmsClient(HttpClient http, IOptions<FmsOptions> options) : IFmsClient
{
    private const int MaxPaginas = 100;   // guard against an endless loop if TrustTrack keeps returning a token

    private readonly string _key = options.Value.ApiKey
        ?? throw new InvalidOperationException("Fms:ApiKey ontbreekt (user secrets of omgevingsvariabele).");

    public async Task<IReadOnlyList<FmsVehicle>> GetVehiclesAsync(CancellationToken ct) =>
        await GetAsync<List<FmsVehicle>>("objects?version=1", ct);   // /objects returns a plain array, no pages

    public async Task<IReadOnlyList<FmsDriver>> GetDriversAsync(CancellationToken ct) =>
        await GetAllePaginasAsync<FmsPage<FmsDriver>, FmsDriver>(
            "drivers?version=2", p => p.Items, p => p.ContinuationToken, ct);

    public async Task<IReadOnlyList<FmsGeozone>> GetGeozonesAsync(CancellationToken ct) =>
        await GetAllePaginasAsync<FmsPage<FmsGeozone>, FmsGeozone>(
            "geozones?version=1", p => p.Items, p => p.ContinuationToken, ct);

    public async Task<IReadOnlyList<FmsTrip>> GetTripsAsync(string objectId, DateOnly dag, CancellationToken ct)
    {
        var (van, tot) = DagInUtc(dag);
        var pad = $"objects/{Uri.EscapeDataString(objectId)}/trips?version=1" +
                  $"&from_datetime={van:yyyy-MM-ddTHH:mm:ssZ}&to_datetime={tot:yyyy-MM-ddTHH:mm:ssZ}";
        return await GetAllePaginasAsync<FmsTripPage, FmsTrip>(pad, p => p.Trips, p => p.ContinuationToken, ct);
    }

    /// Keeps asking for the next page as long as TrustTrack returns a continuation_token.
    /// `items` and `volgende` say where the list and the token sit in this kind of page
    /// (drivers/geozones use "items", trips use "trips").
    private async Task<List<TItem>> GetAllePaginasAsync<TPage, TItem>(
        string pad, Func<TPage, List<TItem>?> items, Func<TPage, string?> volgende, CancellationToken ct)
    {
        var alle = new List<TItem>();
        string? token = null;
        var paginas = 0;

        do
        {
            if (++paginas > MaxPaginas)
                throw new FmsException(502, "TrustTrack bleef pagina's terugsturen.");

            var url = token is null ? pad : $"{pad}&continuation_token={Uri.EscapeDataString(token)}";
            var pagina = await GetAsync<TPage>(url, ct);
            alle.AddRange(items(pagina) ?? []);
            token = volgende(pagina);
        }
        while (token is not null);

        return alle;
    }

    private async Task<T> GetAsync<T>(string padEnQuery, CancellationToken ct)
    {
        using var res = await http.GetAsync($"{padEnQuery}&api_key={Uri.EscapeDataString(_key)}", ct);
        if (!res.IsSuccessStatusCode) throw await FmsException.FromAsync(res, ct);
        return await res.Content.ReadFromJsonAsync<T>(FmsJson.Options, ct)
            ?? throw new FmsException(502, "Leeg antwoord van TrustTrack.");
    }

    public static (DateTime Van, DateTime Tot) DagInUtc(DateOnly dag)
    {
        var brussel = TimeZoneInfo.FindSystemTimeZoneById("Europe/Brussels");
        return (TimeZoneInfo.ConvertTimeToUtc(dag.ToDateTime(TimeOnly.MinValue), brussel),
                TimeZoneInfo.ConvertTimeToUtc(dag.AddDays(1).ToDateTime(TimeOnly.MinValue), brussel));
    }
}