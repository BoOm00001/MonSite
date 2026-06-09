namespace MonSite.Api.Contrats;

public sealed record DemandeSuiviVisite(
    string TypeEvenement,
    string? CodeOnglet,
    string? CheminPage,
    string? LibelleClique,
    string? CleVisiteur,
    string? MetadonneesJson);
