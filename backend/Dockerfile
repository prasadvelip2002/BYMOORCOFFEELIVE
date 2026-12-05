# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["BymoorCoffee.Api.csproj", "./"]
RUN dotnet restore "BymoorCoffee.Api.csproj"

COPY . .
RUN dotnet publish "BymoorCoffee.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production
EXPOSE 10000

# Render injects PORT dynamically (default 10000); fallback to 5050 locally
CMD ["sh", "-c", "ASPNETCORE_URLS=http://0.0.0.0:${PORT:-5050} dotnet BymoorCoffee.Api.dll"]
