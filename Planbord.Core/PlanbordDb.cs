
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Planbord.Core;

public class PlanbordDb(DbContextOptions<PlanbordDb> options) : IdentityDbContext<AppUser>(options)
{
    public DbSet<Medewerker> Medewerkers => Set<Medewerker>();
    public DbSet<Project> Projecten => Set<Project>();
    public DbSet<Planning> Planningen => Set<Planning>();
    public DbSet<Afwezigheid> Afwezigheden => Set<Afwezigheid>();
    public DbSet<ProjectTaak> Taken => Set<ProjectTaak>();
    public DbSet<Bericht> Berichten => Set<Bericht>();
    public DbSet<Dagrapport> Dagrapporten => Set<Dagrapport>();
    public DbSet<DagrapportRegel> DagrapportRegels => Set<DagrapportRegel>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        base.OnModelCreating(b);
        b.Entity<AppUser>().HasOne(u => u.Medewerker).WithMany().OnDelete(DeleteBehavior.SetNull);
        b.Entity<AppUser>().HasIndex(u => u.MedewerkerId).IsUnique();
        b.Entity<Planning>().HasIndex(p => new { p.Datum, p.MedewerkerId });
        b.Entity<Planning>().HasOne(p => p.Project).WithMany().OnDelete(DeleteBehavior.Restrict);
        b.Entity<Project>().HasOne(p => p.Projectleider).WithMany().OnDelete(DeleteBehavior.Restrict);
        b.Entity<Bericht>().HasIndex(m => new { m.MedewerkerId, m.Datum }).IsUnique();
        b.Entity<Dagrapport>().HasIndex(r => new { r.MedewerkerId, r.Datum }).IsUnique();
        b.Entity<Dagrapport>().Property(r => r.Status).HasConversion<string>().HasMaxLength(20);
        b.Entity<DagrapportRegel>().Property(r => r.Status).HasConversion<string>().HasMaxLength(20);
        b.Entity<DagrapportRegel>().HasOne(r => r.Project).WithMany().OnDelete(DeleteBehavior.Restrict);
    }
}
