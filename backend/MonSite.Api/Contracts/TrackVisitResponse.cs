namespace MonSite.Api.Contracts;

public sealed record TrackVisitResponse(
    bool Accepted,
    string Message);
