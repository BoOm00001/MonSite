using MonSite.Api.Contracts;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("PortfolioFrontend", policy =>
    {
        policy
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowAnyOrigin();
    });
});

var app = builder.Build();

app.UseCors("PortfolioFrontend");

app.MapGet("/health", () => Results.Ok(new
{
    status = "ok",
    service = "MonSite.Api"
}));

app.MapPost("/api/visits/events", (TrackVisitRequest request) =>
{
    var response = new TrackVisitResponse(
        Accepted: true,
        Message: "Visit event received. Oracle persistence will be added later.");

    return Results.Accepted(value: response);
});

app.Run();
