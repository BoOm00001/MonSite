namespace MonSite.Api.Contracts;

public sealed record TrackVisitRequest(
    string EventType,
    string? TabCode,
    string? PagePath,
    string? ClickedLabel,
    string? VisitorKey,
    string? MetadataJson);
