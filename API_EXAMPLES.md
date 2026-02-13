# SmartInventory API - HTTP Request Examples

This file contains example HTTP requests to test the SmartInventory API.
You can use these with REST clients like Postman, Insomnia, or VS Code REST Client extension.

## Base URL
```
https://localhost:5001/api
```

---

## Categories

### Get All Categories
```http
GET https://localhost:5001/api/categories
```

### Get Category by ID
```http
GET https://localhost:5001/api/categories/11111111-1111-1111-1111-111111111111
```

### Create Category
```http
POST https://localhost:5001/api/categories
Content-Type: application/json

{
  "name": "Furniture",
  "description": "Home and office furniture"
}
```

### Update Category
```http
PUT https://localhost:5001/api/categories/11111111-1111-1111-1111-111111111111
Content-Type: application/json

{
  "name": "Electronics & Gadgets",
  "description": "Electronic devices, gadgets and accessories"
}
```

### Delete Category
```http
DELETE https://localhost:5001/api/categories/11111111-1111-1111-1111-111111111111
```

---

## Products

### Get All Products (Paginated)
```http
GET https://localhost:5001/api/products?pageNumber=1&pageSize=10
```

### Get Products with Search
```http
GET https://localhost:5001/api/products?pageNumber=1&pageSize=10&searchTerm=laptop
```

### Get Product by ID
```http
GET https://localhost:5001/api/products/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa
```

### Create Product
```http
POST https://localhost:5001/api/products
Content-Type: application/json

{
  "name": "iPhone 15 Pro",
  "description": "Latest Apple iPhone with A17 Pro chip",
  "sku": "APPLE-IP15PRO-256GB",
  "price": 999.99,
  "quantity": 50,
  "lowStockAlertQuantity": 10,
  "overStockAlertQuantity": 200,
  "categoryId": "11111111-1111-1111-1111-111111111111"
}
```

### Update Product
```http
PUT https://localhost:5001/api/products/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa
Content-Type: application/json

{
  "name": "Laptop Dell XPS 15 (Updated)",
  "description": "High-performance laptop with 15-inch 4K display",
  "sku": "DELL-XPS-15-2024",
  "price": 1599.99,
  "quantity": 30,
  "lowStockAlertQuantity": 10,
  "overStockAlertQuantity": 100,
  "categoryId": "11111111-1111-1111-1111-111111111111"
}
```

### Delete Product
```http
DELETE https://localhost:5001/api/products/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa
```

### Get Product Stock Status
```http
GET https://localhost:5001/api/products/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb/stock-status
```

---

## Expected Responses

### Success Response Format
```json
{
  "success": true,
  "message": "Success",
  "data": { ... },
  "errors": null
}
```

### Error Response Format
```json
{
  "success": false,
  "message": "Error message",
  "data": null,
  "errors": ["Error detail 1", "Error detail 2"]
}
```

### Stock Status Response
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "productId": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    "productName": "Wireless Mouse Logitech",
    "currentQuantity": 5,
    "status": "LOW_STOCK",
    "statusDescription": "Stock level is below the low stock alert threshold"
  }
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "items": [ ... ],
    "totalCount": 100,
    "pageNumber": 1,
    "pageSize": 10,
    "totalPages": 10,
    "hasPreviousPage": false,
    "hasNextPage": true
  }
}
```

---

## Seeded Data IDs

Use these IDs for testing:

### Categories
- Electronics: `11111111-1111-1111-1111-111111111111`
- Clothing: `22222222-2222-2222-2222-222222222222`
- Books: `33333333-3333-3333-3333-333333333333`

### Products
- Laptop Dell XPS 15: `aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa` (Normal stock)
- Wireless Mouse: `bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb` (Low stock)
- T-Shirt: `cccccccc-cccc-cccc-cccc-cccccccccccc` (Over stock)
- Clean Code Book: `dddddddd-dddd-dddd-dddd-dddddddddddd` (Normal stock)

---

## Validation Rules

### Product
- Name: Required, Max 150 characters
- SKU: Required, Must be unique
- Price: Must be > 0
- Quantity: Must be >= 0
- LowStockAlertQuantity: Must be >= 0
- OverStockAlertQuantity: Must be > 0 and > LowStockAlertQuantity
- CategoryId: Required, Must exist

### Category
- Name: Required, Max 100 characters
- Description: Optional, Max 500 characters
