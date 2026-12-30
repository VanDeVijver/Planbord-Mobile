using System.Text.Json;

namespace Planbord.Api.Fms;

/// Serves anonymized fixture files instead of calling TrustTrack (Fms:Mode=demo, the default).
/// Trips are moved to the requested day, so every day in the demo has data, including today.
public class DemoFmsClient : IFmsClient
{
    private static readonly string Map = Path.Combine(AppContext.BaseDirectory, "Fms", "Fixtures");
    private static readonly TimeZoneInfo Brussel = TimeZoneInfo.FindSystemTimeZoneById("Europe/Brussels");

    private static T Lees<T>(string bestand) =>
        JsonSerializer.Deserialize<T>(File.ReadAllText(Path.Combine(Map, bestand)), FmsJson.Options)!;

    public Task<IReadOnlyList<FmsVehicle>> GetVehiclesAsync(CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<FmsVehicle>>(Lees<List<FmsVehicle>>("objects.json"));

    public Task<IReadOnlyList<FmsDriver>> GetDriversAsync(CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<FmsDriver>>(Lees<FmsPage<FmsDriver>>("drivers.json").Items);

    public Task<IReadOnlyList<FmsGeozone>> GetGeozonesAsync(CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<FmsGeozone>>(Lees<FmsPage<FmsGeozone>>("geozones.json").Items);

    public Task<IReadOnlyList<FmsTrip>> GetTripsAsync(string objectId, DateOnly dag, CancellationToken ct)
    {
        var trips = Lees<FmsTripPage>("trips.json").Trips
            .Where(t => t.ObjectId == objectId)
            .Select(t => t with
            {
                TripStart = t.TripStart with { Datetime = NaarDag(t.TripStart.Datetime, dag) },
                TripEnd = t.TripEnd with { Datetime = NaarDag(t.TripEnd.Datetime, dag) },
            })
            .OrderBy(t => t.TripStart.Datetime)
            .ToList();

        return Task.FromResult<IReadOnlyList<FmsTrip>>(trips);
    }

    /// Same Brussels clock time, but on `dag`. Goes through Brussels time so that
    /// summer and winter time stay correct (07:04 stays 07:04 on the screen).
    private static DateTimeOffset NaarDag(DateTimeOffset tijd, DateOnly dag)
    {
        var lokaal = TimeZoneInfo.ConvertTime(tijd, Brussel);
        var nieuw = dag.ToDateTime(TimeOnly.FromTimeSpan(lokaal.TimeOfDay));
        return new DateTimeOffset(nieuw, Brussel.GetUtcOffset(nieuw));
    }
}