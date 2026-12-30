using System.Text.Json;

namespace Planbord.Api.Fms;

public static class FmsJson
{
    public static readonly JsonSerializerOptions Options = new() { PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower };
}

// /drivers and /geozones: { items, continuation_token }; /trips: { trips, continuation_token }; /objects: a plain array
public record FmsPage<T>(List<T> Items, string? ContinuationToken);
public record FmsTripPage(List<FmsTrip> Trips, string? ContinuationToken);

public record FmsDriver(string Id, string FirstName, string LastName, List<FmsIdentifier> Identifiers);
public record FmsIdentifier(string Identifier, string Type);
public record FmsVehicle(string Id, string? Name, FmsVehicleParams? VehicleParams);
public record FmsVehicleParams(string? PlateNumber, string? Make, string? Model);
public record FmsGeozone(string Id, string Name);

public record FmsTrip(string ObjectId, int TripDuration, double Mileage,
                      FmsTripPoint TripStart, FmsTripPoint TripEnd, List<string> DriverIds);
public record FmsTripPoint(DateTimeOffset Datetime, double Latitude, double Longitude, FmsAddress? Address);
public record FmsAddress(string? Street, string? HouseNumber, string? Zip, string? Locality);