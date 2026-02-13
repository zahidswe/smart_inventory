# SmartInventory - Quick Start Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [SQL Server](https://www.microsoft.com/sql-server/sql-server-downloads) or SQL Server LocalDB (comes with Visual Studio)
- [Visual Studio 2022](https://visualstudio.microsoft.com/) or [VS Code](https://code.visualstudio.com/) with C# extension

## Step 1: Restore NuGet Packages

Open a terminal in the solution root directory and run:

```bash
dotnet restore
```

## Step 2: Update Connection String (Optional)

The default connection string uses SQL Server LocalDB. If you want to use a different SQL Server instance, update the connection string in:

**File:** `src/SmartInventory.Api/appsettings.json`

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=SmartInventoryDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
  }
}
```

## Step 3: Create the Database

### Option A: Automatic Migration (Recommended for Development)

Simply run the application - migrations will be applied automatically in Development mode.

```bash
cd src/SmartInventory.Api
dotnet run
```

### Option B: Manual Migration

If you prefer to create the database manually:

```bash
cd src/SmartInventory.Api

# Add migration (if not already added)
dotnet ef migrations add InitialCreate --project ../SmartInventory.Infrastructure --startup-project . --context ApplicationDbContext

# Apply migration
dotnet ef database update
```

## Step 4: Run the Application

```bash
cd src/SmartInventory.Api
dotnet run
```

The API will start on:
- HTTPS: `https://localhost:5001`
- HTTP: `http://localhost:5000`

## Step 5: Test the API

### Using Swagger UI

Open your browser and navigate to:
```
https://localhost:5001/swagger
```

You'll see an interactive API documentation where you can test all endpoints.

### Using HTTP Requests

See the `API_EXAMPLES.md` file in the root directory for example HTTP requests you can use with:
- Postman
- Insomnia
- VS Code REST Client extension
- curl

## Seed Data

The application automatically seeds the database with sample data:

### Categories
- Electronics (ID: 11111111-1111-1111-1111-111111111111)
- Clothing (ID: 22222222-2222-2222-2222-222222222222)
- Books (ID: 33333333-3333-3333-3333-333333333333)

### Products
- Laptop Dell XPS 15 (Normal Stock)
- Wireless Mouse Logitech (Low Stock - for testing alerts)
- T-Shirt Cotton Blue (Over Stock - for testing alerts)
- Clean Code Book (Normal Stock)

## Testing Stock Status Feature

To test the stock status feature, try these endpoints:

**Low Stock Product:**
```
GET https://localhost:5001/api/products/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb/stock-status
```

**Over Stock Product:**
```
GET https://localhost:5001/api/products/cccccccc-cccc-cccc-cccc-cccccccccccc/stock-status
```

## Common Commands

### Build the Solution
```bash
dotnet build
```

### Clean and Rebuild
```bash
dotnet clean
dotnet build
```

### Run Tests (if you add test projects later)
```bash
dotnet test
```

### Create a Database Migration
```bash
cd src/SmartInventory.Api
dotnet ef migrations add MigrationName --project ../SmartInventory.Infrastructure --startup-project .
```

### Remove Last Migration
```bash
cd src/SmartInventory.Api
dotnet ef migrations remove --project ../SmartInventory.Infrastructure --startup-project .
```

### Update Database to Latest Migration
```bash
cd src/SmartInventory.Api
dotnet ef database update --project ../SmartInventory.Infrastructure --startup-project .
```

### Drop Database
```bash
cd src/SmartInventory.Api
dotnet ef database drop --project ../SmartInventory.Infrastructure --startup-project .
```

## Troubleshooting

### Problem: "Connection failed" error
**Solution:** Make sure SQL Server or LocalDB is running. Check your connection string in appsettings.json.

### Problem: "Database does not exist" error
**Solution:** Run `dotnet ef database update` or just start the application in Development mode.

### Problem: Port already in use
**Solution:** Change the port in `Properties/launchSettings.json` or kill the process using the port.

### Problem: Cannot connect to LocalDB
**Solution:** Make sure SQL Server LocalDB is installed. Run: `sqllocaldb info` to check available instances.

## Next Steps

1. **Explore the API** - Try all the endpoints using Swagger UI
2. **Test Validations** - Try creating products with invalid data to see validation in action
3. **Test Stock Alerts** - Create products with different stock levels
4. **Add Authentication** - Consider adding JWT authentication for production
5. **Add Tests** - Create unit and integration test projects
6. **Deploy** - Deploy to Azure, AWS, or your preferred hosting platform

## Project Structure

```
SmartInventory/
├── src/
│   ├── SmartInventory.Domain/          # Entities, Enums
│   ├── SmartInventory.Application/     # DTOs, Services, Validators
│   ├── SmartInventory.Infrastructure/  # Data Access, Repositories
│   └── SmartInventory.Api/             # Controllers, Middleware
├── API_EXAMPLES.md                     # HTTP request examples
├── README.md                           # Project documentation
├── QUICK_START.md                      # This file
└── SmartInventory.sln                  # Solution file
```

## Support

For more information, check:
- `README.md` - Full project documentation
- `API_EXAMPLES.md` - Complete API examples
- Swagger UI at `https://localhost:5001/swagger` - Interactive API documentation

Happy Coding! 🚀
