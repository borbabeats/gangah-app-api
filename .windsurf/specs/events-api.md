# Events API Specification

## Dashboard API (`/api/events`)

### GET `/api/events`
**Description**: Get all events with pagination (admin only)

**Query Parameters**:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `sortBy`: Field to sort by (default: 'createdAt')
- `sortOrder`: Sort order 'ASC' or 'DESC' (default: 'DESC')

**Response**:
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Módulo 1 — Fundamentos do Gangah",
      "moduleNumber": 1,
      "description": "Introdução aos ritmos base...",
      "coverImageUrl": "https://...",
      "location": {
        "name": "Estúdio Gangah Centro",
        "address": "Av. Paulista, 1000",
        "latitude": -23.5614,
        "longitude": -46.6558
      },
      "startsAt": "2024-06-01T09:00:00Z",
      "endsAt": "2024-06-01T15:00:00Z",
      "capacity": 40,
      "priceCents": 35000,
      "qrSecret": "hex-string",
      "checkinRadiusMeters": 200,
      "createdAt": "2024-05-01T00:00:00Z"
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 100,
  "pages": 10,
  "hasNext": true,
  "hasPrevious": false
}
```

### POST `/api/events`
**Description**: Create new event (admin only)

**Request Body**:
```json
{
  "title": "string (required)",
  "moduleNumber": "number (1-4, required)",
  "description": "string (optional)",
  "coverImageUrl": "string (optional)",
  "locationName": "string (required)",
  "address": "string (required)",
  "latitude": "number (required)",
  "longitude": "number (required)",
  "startsAt": "ISO datetime (required)",
  "endsAt": "ISO datetime (required)",
  "capacity": "number (optional)",
  "priceCents": "number (required)",
  "checkinRadiusMeters": "number (optional, default: 200)"
}
```

**Validation Rules**:
- `moduleNumber` must be between 1 and 4
- `startsAt` must be before `endsAt`
- `latitude` must be between -90 and 90
- `longitude` must be between -180 and 180
- `capacity` must be positive if provided

### GET `/api/events/:id`
**Description**: Get event by ID (admin only)

### PUT `/api/events/:id`
**Description**: Update event (admin only)

**Request Body**:
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "coverImageUrl": "string (optional)",
  "capacity": "number (optional)",
  "priceCents": "number (optional)",
  "checkinRadiusMeters": "number (optional)"
}
```

### DELETE `/api/events/:id`
**Description**: Delete event (admin only)

## Mobile App API (`/app/events`)

### GET `/app/events`
**Description**: Get upcoming events for students

**Response**: Same as GET `/api/events` but only upcoming events

### GET `/app/events/upcoming`
**Description**: Get only upcoming events

**Response**: Same as GET `/api/events`

### GET `/app/events/:id`
**Description**: Get event details by ID

**Response**: Same as GET `/api/events/:id`

## Business Rules
- Events are organized in 4 modules (course progression)
- Each event has a QR secret for check-ins
- Check-in radius defines acceptable distance for location-based check-ins
- Events can be: future, ongoing, or past
- Mobile app only sees upcoming/ongoing events
