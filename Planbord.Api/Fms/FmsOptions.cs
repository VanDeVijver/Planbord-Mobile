namespace Planbord.Api.Fms;

public class FmsOptions
{
    public string Mode { get; set; } = "demo";      // "demo" or "live"
    public string? ApiKey { get; set; }              
}