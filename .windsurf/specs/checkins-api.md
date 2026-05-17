# Check-ins API Specification

## Mobile App API (`/app/checkins`)

### GET `/app/checkins`
**Description**: Get current user's check-ins

**Response**:
```json
{
  "data": [
    {
      "id": "uuid",
      "userId": "uuid",
      "eventId": "uuid",
      "checkedInAt": "ISO datetime",
      "latitude": "number (optional)",
      "longitude": "number (optional)",
      "method": "qr|manual"
    }
  ]
}
```

### POST `/app/checkins`
**Description**: Create check-in for an event

**Request Body**:
```json
{
  "eventId": "uuid (required)",
  "latitude": "number (optional)",
  "longitude": "number (optional)",
  "method": "string (optional, default: 'qr')"
}
```

**Validation Rules**:
- User must have confirmed registration for the event
- User cannot check-in twice for same event
- Latitude/longitude required for location-based check-ins

**Business Rules**:
- Only confirmed registrations allow check-in
- Location validation against event's checkinRadiusMeters
- QR method scans event QR code
- Manual method for admin override

### GET `/app/checkins/event/:eventId`
**Description**: Get check-ins for a specific event

**Response**: Same as GET `/app/checkins` but filtered by eventId

**Business Rules**:
- Students can only see their own check-ins
- Admins can see all check-ins for event

## Check-in Methods
- **qr**: Scan event QR code (default)
- **manual**: Admin manual override
- **location**: GPS-based (future)

## Business Rules
- One check-in per user per event
- Requires confirmed registration
- Location validation if coordinates provided
- Check-in time recorded automatically
- Used for course progress tracking
