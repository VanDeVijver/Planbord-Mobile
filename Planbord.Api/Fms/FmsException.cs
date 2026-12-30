using System.Net.Http.Json;

namespace Planbord.Api.Fms;

public class FmsException(int status, string message) : Exception(message)
{
    public int Status { get; } = status;

    public static async Task<FmsException> FromAsync(HttpResponseMessage res, CancellationToken ct)
    {
        var status = (int)res.StatusCode;
        var mediaType = res.Content.Headers.ContentType?.MediaType;

        if (mediaType == "text/html")
        {
            return status == 403
                ? new FmsException(status, "Deze functie zit niet in het TrustTrack-abonnement.")
                : new FmsException(status, $"TrustTrack antwoordde met {status}.");
        }


        if (mediaType == "application/json")
        {
            try
            {
                var fout = await res.Content.ReadFromJsonAsync<FmsFout>(FmsJson.Options, ct);
                if (!string.IsNullOrWhiteSpace(fout?.Message))
                    return new FmsException(status, $"TrustTrack: {fout.Message}");
            }
            catch (System.Text.Json.JsonException)
            {

            }
        }


        return new FmsException(status, $"TrustTrack antwoordde met {status}.");
    }

    private record FmsFout(string? Message);
}