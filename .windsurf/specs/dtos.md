# Data Transfer Objects (DTOs)

## Event DTOs

### CreateEventDto
```typescript
{
  title: string;
  moduleNumber: number; // 1-4
  description?: string;
  coverImageUrl?: string;
  locationName: string;
  address: string;
  latitude: number;
  longitude: number;
  startsAt: Date;
  endsAt: Date;
  capacity?: number;
  priceCents: number;
  checkinRadiusMeters?: number;
}
```

### UpdateEventDto
```typescript
{
  title?: string;
  description?: string;
  coverImageUrl?: string;
  capacity?: number;
  priceCents?: number;
  checkinRadiusMeters?: number;
}
```

## Registration DTOs

### CreateRegistrationDto
```typescript
{
  userId: string;
  eventId: string;
  notes?: string;
}
```

## Check-in DTOs

### CreateCheckinDto
```typescript
{
  userId: string;
  eventId: string;
  latitude?: number;
  longitude?: number;
  method?: string; // default: 'qr'
}
```

## Product DTOs

### CreateProductDto
```typescript
{
  name: string;
  description?: string;
  category: 'apparel' | 'accessories' | 'drinkware';
  priceCents: number;
  imageUrl: string;
  inStock?: boolean;
}
```

## Profile DTOs

### CreateProfileDto
```typescript
{
  id: string;
  fullName?: string;
  avatarUrl?: string;
  phone?: string;
  roles: string[];
}
```

### UpdateProfileDto
```typescript
{
  fullName?: string;
  avatarUrl?: string;
  phone?: string;
}
```

## Validation Rules
- All required fields must be present
- Optional fields can be omitted
- Enums must match allowed values
- Dates must be ISO 8601 format
- Numbers must be within valid ranges
- UUIDs must be valid UUID v4 format
