# SmartInventory Management System

A full-stack inventory management system built with ASP.NET Core 8 Web API (backend) and Angular 20 (frontend), following Clean Architecture and enterprise-level best practices.

## 🏗️ Architecture

### Backend (ASP.NET Core 8)

The solution follows Clean Architecture with the following layers:

- **Domain**: Contains entities and enums
- **Application**: Contains DTOs, interfaces, services, validators, and mappings
- **Infrastructure**: Contains data access (EF Core, repositories, Unit of Work)
- **API**: Contains controllers, middleware, and configuration

### Frontend (Angular 20)

The frontend follows feature-based architecture with:

- **Core**: Models, services, interceptors
- **Shared**: Reusable components (navbar, sidebar, dialogs, loading spinner)
- **Features**: Product and Category management modules with lazy loading
- **Standalone Components**: Using Angular's latest standalone API

## 🚀 Technologies

### Backend Stack
- ASP.NET Core 8
- Entity Framework Core 9
- PostgreSQL (with Npgsql)
- AutoMapper
- FluentValidation
- Swagger/OpenAPI

### Frontend Stack
- Angular 20.1 (with Zoneless Change Detection)
- Angular Material 21.1.4
- RxJS 7.8.0
- TypeScript
- SCSS
- Signal-based State Management

## 📦 Getting Started

### Prerequisites

- .NET 8 SDK
- PostgreSQL 12+ (running on localhost:5432)
- Node.js 18+ and npm
- Angular CLI 20+

### Backend Setup

1. Clone the repository
2. Update the connection string in `src/SmartInventory.Api/appsettings.Development.json` if needed:
   - Default: `Host=localhost;Port=5432;Database=smartinventory;Username=postgres;Password=YourPassword`
3. Ensure PostgreSQL is running on your local machine
4. Run the database migrations:

```bash
cd src/SmartInventory.Api
dotnet ef migrations add InitialCreate --project ../SmartInventory.Infrastructure --startup-project .
dotnet ef database update
```

Or simply run the application in Development mode - migrations will be applied automatically.

4. Run the API:

```bash
cd src/SmartInventory.Api
dotnet run
```

5. Navigate to `https://localhost:5001/swagger` to explore the API

### Frontend Setup

1. Navigate to the Angular app directory:

```bash
cd smart-inventory-ui
```

2. Install dependencies:

```bash
npm install
```

3. Update the API URL in `src/environments/environment.ts` if needed (default: `https://localhost:5001/api`)

4. Run the development server:

```bash
npm start
```

5. Navigate to `http://localhost:4200` to access the application

6. Build for production:

```bash
npm run build
```

## ✨ Features

### Product Management
- ✅ View products with Material Design table
- ✅ Pagination and search (by Name/SKU)
- ✅ Filter by stock status (LOW_STOCK, NORMAL, OVER_STOCK)
- ✅ Color-coded stock status badges
- ✅ Create, update, and delete products
- ✅ Real-time validation with reactive forms
- ✅ Category assignment
- ✅ Min/max stock level tracking

### Category Management
- ✅ View all categories
- ✅ Paginated list with search
- ✅ Create, update, and delete categories
- ✅ Form validation
- ✅ Delete confirmation dialog

### UI/UX Features
- ✅ Responsive Material Design interface
- ✅ Fixed navigation with sidebar
- ✅ Global loading spinner
- ✅ Toast notifications (success/error/info)
- ✅ Confirmation dialogs for destructive actions
- ✅ Error handling with user-friendly messages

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

## 📁 Project Structure

```
SmartInventory/
├── src/                              # Backend (ASP.NET Core)
│   ├── SmartInventory.Domain/
│   │   ├── Common/                   # Base entities
│   │   ├── Entities/                 # Product, Category
│   │   └── Enums/                    # StockStatus
│   ├── SmartInventory.Application/
│   │   ├── DTOs/                     # Data Transfer Objects
│   │   ├── Interfaces/               # Repository & Service contracts
│   │   ├── Mappings/                 # AutoMapper profiles
│   │   ├── Services/                 # Business logic
│   │   └── Validators/               # FluentValidation rules
│   ├── SmartInventory.Infrastructure/
│   │   ├── Data/                     # DbContext, migrations, seed data
│   │   └── Repositories/             # EF Core implementations
│   └── SmartInventory.Api/
│       ├── Controllers/              # API endpoints
│       ├── Middleware/               # Global exception handler
│       ├── Filters/                  # Validation filter
│       └── Program.cs                # App configuration
├── smart-inventory-ui/               # Frontend (Angular)
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/                 # Core services & models
│   │   │   │   ├── models/           # TypeScript interfaces
│   │   │   │   │   ├── enums/        # StockStatus enum
│   │   │   │   │   ├── product.model.ts
│   │   │   │   │   ├── category.model.ts
│   │   │   │   │   └── common.model.ts
│   │   │   │   ├── services/         # API, Loading, Notification
│   │   │   │   └── interceptors/     # HTTP interceptors
│   │   │   ├── shared/               # Shared components
│   │   │   │   └── components/
│   │   │   │       ├── navbar/       # Top navigation
│   │   │   │       ├── sidebar/      # Side menu
│   │   │   │       ├── loading-spinner/
│   │   │   │       └── delete-confirm-dialog/
│   │   │   ├── features/             # Feature modules
│   │   │   │   ├── dashboard/        # Dashboard page
│   │   │   │   ├── products/
│   │   │   │   │   ├── pages/
│   │   │   │   │   │   └── product-list/  # List page
│   │   │   │   │   ├── components/
│   │   │   │   │   │   └── product-form/  # Create/Edit form
│   │   │   │   │   └── services/
│   │   │   │   │       └── product.service.ts
│   │   │   │   └── categories/
│   │   │   │       ├── pages/
│   │   │   │       │   └── category-list/
│   │   │   │       ├── components/
│   │   │   │       │   └── category-form/
│   │   │   │       └── services/
│   │   │   │           └── category.service.ts
│   │   │   ├── app.config.ts         # App configuration
│   │   │   └── app.routes.ts         # Routing configuration
│   │   ├── environments/             # Environment configs
│   │   ├── index.html                # Entry HTML
│   │   ├── main.ts                   # Bootstrap
│   │   └── styles.scss               # Global styles
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
└── SmartInventory.sln
```

## 🔧 Global Exception Handling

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

## ✅ Validation

### Backend Validation
All DTOs are validated using FluentValidation:
- Product name: required, max 150 characters
- Product SKU: required, unique
- Product price: must be greater than 0
- Category references are validated

### Frontend Validation
Reactive forms with built-in validators:
- Required field validation
- Pattern matching for SKU
- Min/max value validation
- Real-time error messages

## 🎨 Angular Architecture Highlights

### Standalone Components
- No NgModules required
- Simplified dependency management
- Better tree-shaking

### Lazy Loading
- Feature modules loaded on demand
- Reduced initial bundle size
- Improved performance

### HTTP Interceptors
- **Loading Interceptor**: Automatic loading spinner
- **Error Interceptor**: Global error handling and notification

### Separation of Concerns
- Every component has separate `.ts`, `.html`, and `.scss` files
- Feature-based folder structure
- Services colocated with features
- Models centralized in core

### Material Design
- Consistent UI/UX with Angular Material
- Responsive layout
- Accessibility built-in

## 📚 Additional Documentation

- [Project Structure](PROJECT_STRUCTURE.md) - Detailed structure overview
- [Quick Start Guide](QUICK_START.md) - Step-by-step setup
- [API Examples](API_EXAMPLES.md) - cURL and HTTP examples

## 🛠️ Development

### Running Tests
```bash
# Backend tests
cd src/SmartInventory.Api
dotnet test

# Frontend tests
cd smart-inventory-ui
npm test
```

### Code Quality
```bash
# Frontend linting
npm run lint
```

## 🚀 Production Deployment

### Backend
```bash
dotnet publish -c Release -o ./publish
```

### Frontend
```bash
npm run build --configuration production
```

The production build will be in `smart-inventory-ui/dist/smart-inventory-ui`.

## 🌐 Environment Configuration

### Backend
Update `src/SmartInventory.Api/appsettings.Development.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=smartinventory;Username=postgres;Password=YourPassword"
  }
}
```

**PostgreSQL Connection String Format:**
- `Host`: Database server hostname (default: localhost)
- `Port`: PostgreSQL port (default: 5432)
- `Database`: Database name
- `Username`: PostgreSQL username
- `Password`: PostgreSQL password

### Frontend
Update `smart-inventory-ui/src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:5001/api'
};
```

## 📝 License

This project is licensed under the MIT License.
