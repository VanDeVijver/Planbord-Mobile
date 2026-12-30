using System.Net.Http.Json;

namespace Planbord.Api.Fms;

public class FmsException(int status, string message) : Exception(message)
{
    public int Status { get; } = status;

    public static async Task<FmsException> FromAsync(HttpResponseMessage res, CancellationToken ct)
    {
        var status = (int)res.StatusCode;
        var isJson = res.Content.Headers.ContentType?.MediaType == "application/json";

        // TODO 1: HTML + 403  → "Deze functie zit niet in het TrustTrack-abonnement."
        // TODO 2: JSON        → read { message } with ReadFromJsonAsync<FmsFout>(ct) and use it when present
        // TODO 3: otherwise   → $"TrustTrack antwoordde met {status}."
        // NEVER put res.RequestMessage.RequestUri in the message: it contains the api_key.
        throw new NotImplementedException();
    }

    private record FmsFout(string? Message);
}