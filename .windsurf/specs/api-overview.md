# Gangah API - Overview

## Base URLs
- **Dashboard API**: `http://localhost:3000/api`
- **Mobile App API**: `http://localhost:3000/app`

## Authentication
- Dashboard endpoints require admin role
- Mobile App endpoints require authenticated user
- JWT-based authentication (✅ implemented)
  - Access tokens expire in 15 minutes
  - Refresh tokens expire in 7 days
  - Bearer token authentication via Authorization header

## Response Format
All responses follow this structure:
```json
{
  "data": {},
  "message": "",
  "error": ""
}
```

## Error Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

## Business Rules
- Events have 4 modules (1-4)
- Registration status flow: pending → confirmed/rejected/cancelled
- Check-ins only allowed for confirmed registrations
- Event photos visible only after event ends
- Products can be filtered by category and stock status
