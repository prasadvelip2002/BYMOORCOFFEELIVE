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
var allowedOriginsRaw = builder.Configuration["Cors:AllowedOrigins"] ?? builder.Configuration["CORS_ORIGIN"];
var allowedOrigins = string.IsNullOrWhiteSpace(allowedOriginsRaw)
    ? Array.Empty<string>()
    : allowedOriginsRaw.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        if (allowedOrigins.Length > 0)
        {
            policy.WithOrigins(allowedOrigins)
                  .AllowAnyMethod()
                  .AllowAnyHeader()
                  .AllowCredentials();
        }
        else
        {
            policy.SetIsOriginAllowed(origin =>
                  {
                      if (!Uri.TryCreate(origin, UriKind.Absolute, out var uri)) return false;
                      return uri.Host.Equals("localhost", StringComparison.OrdinalIgnoreCase) ||
                             uri.Host.Equals("127.0.0.1", StringComparison.OrdinalIgnoreCase) ||
                             uri.Host.EndsWith(".vercel.app", StringComparison.OrdinalIgnoreCase) ||
                             uri.Host.EndsWith(".onrender.com", StringComparison.OrdinalIgnoreCase) ||
                             uri.Host.EndsWith(".lovable.app", StringComparison.OrdinalIgnoreCase);
                  })
                  .AllowAnyMethod()
                  .AllowAnyHeader()
                  .AllowCredentials();
        }
    });
});

// Configure PostgreSQL via Entity Framework Core (supports both Npgsql Key=Value and postgresql:// URI from Neon/Render)
var rawConnectionString = builder.Configuration.GetConnectionString("DefaultConnection");
var connectionString = rawConnectionString;

if (!string.IsNullOrWhiteSpace(rawConnectionString) &&
    (rawConnectionString.StartsWith("postgres://", StringComparison.OrdinalIgnoreCase) ||
     rawConnectionString.StartsWith("postgresql://", StringComparison.OrdinalIgnoreCase)))
{
    var uri = new Uri(rawConnectionString);
    var userInfo = uri.UserInfo.Split(':', 2);
    var csb = new Npgsql.NpgsqlConnectionStringBuilder
    {
        Host = uri.Host,
        Port = uri.Port > 0 ? uri.Port : 5432,
        Database = uri.AbsolutePath.TrimStart('/'),
        Username = userInfo.Length > 0 ? Uri.UnescapeDataString(userInfo[0]) : string.Empty,
        Password = userInfo.Length > 1 ? Uri.UnescapeDataString(userInfo[1]) : string.Empty,
        SslMode = Npgsql.SslMode.Require,
    };
    connectionString = csb.ConnectionString;
}

builder.Services.AddDbContext<AppDbContext>(options =>
{
    if (!string.IsNullOrEmpty(connectionString))
    {
        options.UseNpgsql(connectionString);
    }
});

// Register Services
builder.Services.AddHttpClient();
builder.Services.AddScoped<IRazorpayService, RazorpayService>();
builder.Services.AddScoped<IShippingService, ShippingService>();
builder.Services.AddScoped<IWhatsAppService, WhatsAppService>();
builder.Services.AddSingleton<IAdminAuthService, AdminAuthService>();
builder.Services.AddSingleton<IPasswordResetStore, PasswordResetStore>();
builder.Services.AddSingleton<INotificationService, NotificationService>();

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
