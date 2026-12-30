using System.Globalization;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.WebUtilities;
using Planbord.Core;
using Planbord.Api.Fms;

CultureInfo.DefaultThreadCurrentCulture = CultureInfo.DefaultThreadCurrentUICulture = new CultureInfo("nl-BE");

var builder = WebApplication.CreateBuilder(args);
if (Environment.GetEnvironmentVariable("PORT") is { Length: > 0 } port)
    builder.WebHost.UseUrls($"http://0.0.0.0:{port}");   // Render passes the port in PORT

builder.Services.AddDbContext<PlanbordDb>(o => o.UseNpgsql(
    builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException("ConnectionStrings:DefaultConnection ontbreekt (user secrets of omgevingsvariabele).")));

// Identity without cookies: only users, roles and password hashing. Login with JWT comes in Phase 4.
builder.Services.AddIdentityCore<AppUser>(o =>
    {
        o.User.RequireUniqueEmail = true;
        o.Password.RequiredLength = 8;
        o.Password.RequireNonAlphanumeric = false;
    })
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<PlanbordDb>();

builder.Services.AddScoped<PlanbordService>();

builder.Services.Configure<FmsOptions>(builder.Configuration.GetSection("Fms"));
if (builder.Configuration["Fms:Mode"] == "live")
    builder.Services.AddHttpClient<IFmsClient, FmsClient>(c =>   {
        c.BaseAddress = new Uri("https://api.fm-track.com/");
        c.Timeout = TimeSpan.FromSeconds(20);
    });
else
    builder.Services.AddSingleton<IFmsClient, DemoFmsClient>();


    builder.Services.AddHealthChecks();

// The web version of the Expo app runs on another origin (localhost:8081), so the API must allow it.
var origins = builder.Configuration.GetSection("Cors:Origins").Get<string[]>() ?? ["http://localhost:8081"];
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.WithOrigins(origins).AllowAnyHeader().AllowAnyMethod()));

builder.Services.Configure<ForwardedHeadersOptions>(o =>
{
    // Render terminates TLS at its proxy.
    o.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    o.KnownNetworks.Clear();
    o.KnownProxies.Clear();
});

var app = builder.Build();

await using (var scope = app.Services.CreateAsyncScope())
{
    var db = scope.ServiceProvider.GetRequiredService<PlanbordDb>();
    await db.Database.MigrateAsync();

    var rollen = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();
    foreach (var rol in Rollen.Alle)
        if (!await rollen.RoleExistsAsync(rol)) await rollen.CreateAsync(new IdentityRole(rol));

    // Owner account from configuration (Admin:Email / Admin:Password)
    var email = app.Configuration["Admin:Email"];
    var wachtwoord = app.Configuration["Admin:Password"];
    var users = scope.ServiceProvider.GetRequiredService<UserManager<AppUser>>();
    if (!string.IsNullOrWhiteSpace(email) && !string.IsNullOrWhiteSpace(wachtwoord) && await users.FindByEmailAsync(email) is null)
    {
        var admin = new AppUser { UserName = email, Email = email, EmailConfirmed = true };
        var res = await users.CreateAsync(admin, wachtwoord);
        if (!res.Succeeded) throw new InvalidOperationException("Admin aanmaken mislukt: " + string.Join("; ", res.Errors.Select(e => e.Description)));
        await users.AddToRoleAsync(admin, Rollen.Eigenaar);
    }

    // Demo data and test accounts: also on Render (Production), switched on with Seed:Demo
    if (app.Configuration.GetValue<bool>("Seed:Demo"))
    {
        if (!await db.Medewerkers.AnyAsync())
        {
            var brussel = TimeZoneInfo.FindSystemTimeZoneById("Europe/Brussels");
            var vandaag = DateOnly.FromDateTime(TimeZoneInfo.ConvertTime(DateTime.UtcNow, brussel));
            await DemoData.Reset(db, vandaag);
        }

        var demoWachtwoord = app.Configuration["Seed:Password"]
            ?? throw new InvalidOperationException("Seed:Password ontbreekt (user secrets of omgevingsvariabele).");
        await Planbord.Api.DemoAccounts.SeedAsync(users, db, demoWachtwoord);
    }
}

app.UseForwardedHeaders();

// One error shape for the whole API: { status, error, details? }
app.UseExceptionHandler(fout => fout.Run(async ctx =>
{
    var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;

if (ex is FmsException fms)                   
    {
        ctx.Response.StatusCode = StatusCodes.Status502BadGateway;
        await ctx.Response.WriteAsJsonAsync(new ApiFout(502, fms.Message, new { code = "trustTrack" }));
        return;                                   
    }

    app.Logger.LogError(ex, "Onverwachte fout");
    ctx.Response.StatusCode = StatusCodes.Status500InternalServerError;
    await ctx.Response.WriteAsJsonAsync(new ApiFout(500, "Er ging iets mis op de server."));
}));
app.UseStatusCodePages(async ctx =>
{
    // 401, 403, 404… without their own body still get the same JSON shape
    var res = ctx.HttpContext.Response;
    await res.WriteAsJsonAsync(new ApiFout(res.StatusCode, ReasonPhrases.GetReasonPhrase(res.StatusCode)));
});
app.UseCors();

app.MapHealthChecks("/healthz");
//test endpoints
app.MapGet("/api/ping", () => new { ok = true, tijd = DateTime.UtcNow });
app.MapGet("/api/fms/vehicles", (IFmsClient fms, CancellationToken ct) => fms.GetVehiclesAsync(ct));

app.Run();

public record ApiFout(int Status, string Error, object? Details = null);