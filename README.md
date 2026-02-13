# SmartInventory API

A production-ready ASP.NET Core 8 Web API for inventory management system built with Clean Architecture principles.

## Architecture

The solution follows Clean Architecture with the following layers:

- **Domain**: Contains entities and enums
- **Application**: Contains DTOs, interfaces, services, validators, and mappings
- **Infrastructure**: Contains data access (EF Core, repositories, Unit of Work)
- **API**: Contains controllers, middleware, and configuration

## Technologies

- ASP.NET Core 8
- Entity Framework Core 8
- SQL Server
- AutoMapper
- FluentValidation
- Swagger/OpenAPI

## Getting Started

### Prerequisites

- .NET 8 SDK
- SQL Server or SQL Server LocalDB

### Setup

1. Clone the repository
2. Update the connection string in `appsettings.json` if needed
3. Run the database migrations:

```bash
cd src/SmartInventory.Api
dotnet ef migrations add InitialCreate --project ../SmartInventory.Infrastructure --startup-project .
dotnet ef database update
```

Or simply run the application in Development mode - migrations will be applied automatically.

4. Run the application:

```bash
dotnet run
```

5. Navigate to `https://localhost:5001/swagger` to explore the API

## Features

### Product Management
- Get all products (with pagination and search by Name/SKU)
- Get product by ID
- Create new product
- Update existing product
- Delete product
- Check stock status (LOW_STOCK, NORMAL, OVER_STOCK)

### Category Management
- Get all categories
- Get category by ID
- Create new category
- Update existing category
- Delete category

## API Endpoints

### Products

- `GET /api/products` - Get paginated products with optional search
  - Query params: `pageNumber`, `pageSize`, `searchTerm`
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product
- `GET /api/products/{id}/stock-status` - Get stock status

### Categories

- `GET /api/categories` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `POST /api/categories` - Create new category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

## Seed Data

The application includes seed data for development:

- 3 Categories: Electronics, Clothing, Books
- 4 Sample products with different stock levels

## Project Structure

```
SmartInventory/
├── src/
│   ├── SmartInventory.Domain/
│   │   ├── Common/
│   │   ├── Entities/
│   │   └── Enums/
│   ├── SmartInventory.Application/
│   │   ├── DTOs/
│   │   ├── Interfaces/
│   │   ├── Mappings/
│   │   ├── Services/
│   │   └── Validators/
│   ├── SmartInventory.Infrastructure/
│   │   ├── Data/
│   │   └── Repositories/
│   └── SmartInventory.Api/
│       ├── Controllers/
│       ├── Middleware/
│       └── Program.cs
└── SmartInventory.sln
```

## Global Exception Handling

The API includes a global exception handler middleware that catches and formats all exceptions:

- Validation errors (400)
- Invalid operations (400)
- Not found errors (404)
- Internal server errors (500)

All responses follow a consistent format:

```json
{
  "success": true/false,
  "message": "Success message",
  "data": {},
  "errors": []
}
```

## Validation

All DTOs are validated using FluentValidation:

- Product name: required, max 150 characters
- Product SKU: required, unique
- Product price: must be greater than 0
- Category references are validated

## License

This project is licensed under the MIT License.
