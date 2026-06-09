using MonSite.Api.Contrats;

var constructeur = WebApplication.CreateBuilder(args);

constructeur.Services.AddCors(options =>
{
    options.AddPolicy("InterfacePortfolio", regle =>
    {
        regle
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowAnyOrigin();
    });
});

var application = constructeur.Build();

application.UseCors("InterfacePortfolio");

application.MapGet("/sante", () => Results.Ok(new
{
    etat = "ok",
    service = "MonSite.Api"
}));

application.MapPost("/api/visites/evenements", (DemandeSuiviVisite demande) =>
{
    var reponse = new ReponseSuiviVisite(
        Accepte: true,
        Message: "Événement de visite reçu. La persistance Oracle sera ajoutée plus tard.");

    return Results.Accepted(value: reponse);
});

application.Run();
