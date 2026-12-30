namespace Planbord.Api.Fms;

public interface IFmsClient
{
    Task<IReadOnlyList<FmsVehicle>> GetVehiclesAsync(CancellationToken ct);
    Task<IReadOnlyList<FmsDriver>> GetDriversAsync(CancellationToken ct);
    Task<IReadOnlyList<FmsGeozone>> GetGeozonesAsync(CancellationToken ct);
    Task<IReadOnlyList<FmsTrip>> GetTripsAsync(string objectId, DateOnly dag, CancellationToken ct);
}