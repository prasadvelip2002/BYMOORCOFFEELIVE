using System;
using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using BymoorCoffee.Api.Data;
using BymoorCoffee.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// Add Controllers
builder.Services.AddControllers();

// Configure CORS for Frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.SetIsOriginAllowed(origin => true) // allow localhost & vercel deployments
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

// Configure PostgreSQL via Entity Framework Core
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
{
    if (!string.IsNullOrEmpty(connectionString))
    {
        options.UseNpgsql(connectionString);
    }
});

// Register Services
builder.Services.AddScoped<IRazorpayService, RazorpayService>();

builder.Services.AddOpenApi();

var app = builder.Build();

// Auto-migrate or Seed data on start
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    try
    {
        AppDbContext.EnsureSchema(db);
        AppDbContext.SeedData(db);
    }
    catch (Exception ex)
    {
        Console.WriteLine($"[Database Notice]: PostgreSQL connection deferred or unavailable: {ex.Message}");
    }
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("AllowFrontend");

app.MapControllers();

// Root health check endpoint
app.MapGet("/", () => Results.Ok(new
{
    status = "healthy",
    service = "Bymoor Coffee Chikmagalur .NET Core API",
    version = "1.0.0",
    time = DateTime.UtcNow
}));

app.Run();
