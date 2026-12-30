using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Planbord.Core;

namespace Planbord.Api;

/// Test accounts for the demo and the teacher: one planner and two employees.
/// The owner comes from Admin:Email / Admin:Password.
public static class DemoAccounts
{
    public static async Task SeedAsync(UserManager<AppUser> users, PlanbordDb db, string wachtwoord)
    {
        await MaakAsync(users, "planner@planbord.test", Rollen.Planner, null, wachtwoord);
        await MaakAsync(users, "jan@planbord.test", Rollen.Medewerker, await MedewerkerId(db, "Jan Peeters"), wachtwoord);
        await MaakAsync(users, "sofie@planbord.test", Rollen.Medewerker, await MedewerkerId(db, "Sofie Janssens"), wachtwoord);
    }

    private static Task<int> MedewerkerId(PlanbordDb db, string naam) =>
        db.Medewerkers.Where(m => m.Naam == naam).Select(m => m.Id).SingleAsync();

    private static async Task MaakAsync(UserManager<AppUser> users, string email, string rol, int? medewerkerId, string wachtwoord)
    {
        var user = await users.FindByEmailAsync(email);
        if (user is null)
        {
            user = new AppUser { UserName = email, Email = email, EmailConfirmed = true };
            var res = await users.CreateAsync(user, wachtwoord);
            if (!res.Succeeded)
                throw new InvalidOperationException($"{email} aanmaken mislukt: " + string.Join("; ", res.Errors.Select(e => e.Description)));
            await users.AddToRoleAsync(user, rol);
        }

        // DemoData.Reset recreates the employees with new ids, so always link again
        if (user.MedewerkerId != medewerkerId)
        {
            user.MedewerkerId = medewerkerId;
            await users.UpdateAsync(user);
        }
    }
}
