# Products API Specification

## Dashboard API (`/api/products`)

### GET `/api/products`
**Description**: Get all products (admin only)

**Response**:
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "string",
      "description": "string (optional)",
      "category": "apparel|accessories|drinkware",
      "priceCents": "number",
      "imageUrl": "string",
      "inStock": "boolean",
      "createdAt": "ISO datetime"
    }
  ]
}
```

### POST `/api/products`
**Description**: Create new product (admin only)

**Request Body**:
```json
{
  "name": "string (required)",
  "description": "string (optional)",
  "category": "apparel|accessories|drinkware (required)",
  "priceCents": "number (required)",
  "imageUrl": "string (required)",
  "inStock": "boolean (optional, default: true)"
}
```

**Validation Rules**:
- `category` must be one of: apparel, accessories, drinkware
- `priceCents` must be non-negative
- `imageUrl` is required

### GET `/api/products/:id`
**Description**: Get product by ID (admin only)

### PUT `/api/products/:id`
**Description**: Update product (admin only)

**Request Body**:
```json
{
  "name": "string (optional)",
  "description": "string (optional)",
  "priceCents": "number (optional)",
  "imageUrl": "string (optional)",
  "inStock": "boolean (optional)"
}
```

### DELETE `/api/products/:id`
**Description**: Delete product (admin only)

## Mobile App API (`/app/products`)

### GET `/app/products`
**Description**: Get all available products

**Response**: Same as GET `/api/products`

### GET `/app/products/category/:category`
**Description**: Get products by category

**Parameters**:
- `category`: apparel|accessories|drinkware

**Response**: Same as GET `/api/products` but filtered by category

## Product Categories
- **apparel**: T-shirts, hoodies, etc.
- **accessories**: Hats, bags, etc.
- **drinkware**: Bottles, mugs, etc.

## Business Rules
- Products can be filtered by category
- Stock status affects availability
- Price stored in cents (avoid floating point)
- Images required for all products
- Admins can manage all products
- Students can view and purchase products
