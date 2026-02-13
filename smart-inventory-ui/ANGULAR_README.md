# Smart Inventory Management - Angular UI

A modern Angular 17+ application for managing inventory with products and categories.

## Features

### Architecture
- ✅ Standalone components
- ✅ Angular Material UI
- ✅ Feature module structure
- ✅ Reactive Forms with validation
- ✅ Core API service for HTTP calls
- ✅ Environment-based configuration

### Product Management
- **Product List Page**
  - Table with pagination
  - Search by name and SKU
  - Filter by stock status
  - Color-coded stock badges:
    - 🔴 Low Stock (red)
    - 🟠 Over Stock (orange)
    - 🟢 Normal (green)
- **Create/Edit Product Form**
  - Reactive form validation
  - Real-time field validation
  - Category selection
- **Delete Product**
  - Confirmation dialog

### Category Management
- Category list with pagination
- Create/Edit category forms
- Delete with confirmation
- Search functionality

### UI Components
- Top navigation bar
- Collapsible sidebar navigation
- Toast notifications (success, error, info)
- Global loading spinner
- Responsive design
- Material Design theme

### API Integration
- HTTP interceptors for:
  - Global loading state
  - Error handling
  - Request/response transformation
- Proper error display

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── services/
│   │   │   ├── api.service.ts
│   │   │   ├── loading.service.ts
│   │   │   └── notification.service.ts
│   │   └── interceptors/
│   │       ├── error.interceptor.ts
│   │       └── loading.interceptor.ts
│   ├── features/
│   │   ├── dashboard/
│   │   ├── products/
│   │   │   ├── product-list/
│   │   │   └── product-form/
│   │   └── categories/
│   │       ├── category-list/
│   │       └── category-form/
│   ├── models/
│   │   ├── product.model.ts
│   │   ├── category.model.ts
│   │   ├── common.model.ts
│   │   └── enums/
│   │       └── stock-status.enum.ts
│   ├── services/
│   │   ├── product.service.ts
│   │   └── category.service.ts
│   ├── shared/
│   │   └── components/
│   │       ├── navbar/
│   │       ├── sidebar/
│   │       ├── loading-spinner/
│   │       └── delete-confirm-dialog/
│   └── app.config.ts
└── environments/
    ├── environment.ts
    └── environment.prod.ts
```

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- npm

### Installation

1. Install dependencies:
```bash
cd smart-inventory-ui
npm install
```

### Configuration

Update the API URL in environment files:

**Development** (`src/environments/environment.ts`):
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7001/api'
};
```

**Production** (`src/environments/environment.prod.ts`):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-api-url.com/api'
};
```

### Run Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

### Build for Production

```bash
npm run build
```

Build artifacts will be in the `dist/` directory.

## Key Technologies

- **Angular 20.1** - Latest Angular framework
- **Angular Material 21** - Material Design components
- **RxJS** - Reactive programming
- **TypeScript** - Type-safe JavaScript
- **SCSS** - Styling

## API Integration

The application connects to an ASP.NET Core backend API. Ensure the backend is running before starting the frontend.

**Expected API Endpoints:**

- `GET /api/products` - Get paginated products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product
- `GET /api/categories` - Get paginated categories
- `GET /api/categories/all` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `POST /api/categories` - Create category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

## Features Implemented

- ✅ Standalone components architecture
- ✅ Angular Material UI integration
- ✅ Reactive forms with validation
- ✅ HTTP interceptors for loading and error handling
- ✅ Toast notifications
- ✅ Responsive design
- ✅ Product CRUD operations
- ✅ Category CRUD operations
- ✅ Search and filtering
- ✅ Pagination
- ✅ Stock status indicators with colors
- ✅ Delete confirmation dialogs
- ✅ Environment-based configuration

## Development Notes

- Uses Angular signals for reactive state management
- Zoneless change detection enabled
- Lazy-loaded feature routes
- Material Design theme customization
- Global CSS styles for snackbar notifications
