# Registrations API Specification

## Dashboard API (`/api/registrations`)

### GET `/api/registrations`
**Description**: Get all registrations (admin only)

**Response**:
```json
{
  "data": [
    {
      "id": "uuid",
      "userId": "uuid",
      "eventId": "uuid",
      "status": "pending|confirmed|rejected|cancelled",
      "notes": "string (optional)",
      "requestedAt": "ISO datetime",
      "confirmedAt": "ISO datetime (nullable)"
    }
  ]
}
```

### POST `/api/registrations`
**Description**: Create new registration (admin only)

**Request Body**:
```json
{
  "userId": "uuid (required)",
  "eventId": "uuid (required)",
  "notes": "string (optional)"
}
```

**Validation Rules**:
- User cannot register for same event twice
- Default status is `pending`

### PATCH `/api/registrations/:id/confirm`
**Description**: Confirm registration (admin only)

**Business Rules**:
- Only `pending` registrations can be confirmed
- Sets `confirmedAt` timestamp

### PATCH `/api/registrations/:id/reject`
**Description**: Reject registration (admin only)

**Business Rules**:
- Only `pending` registrations can be rejected

### PATCH `/api/registrations/:id/cancel`
**Description**: Cancel registration (admin only)

**Business Rules**:
- Cannot cancel already cancelled registrations
- Cannot cancel rejected registrations

## Mobile App API (`/app/registrations`)

### GET `/app/registrations`
**Description**: Get current user's registrations

**Response**: Same as GET `/api/registrations` but filtered by current user

### POST `/app/registrations`
**Description**: Register for an event

**Request Body**: Same as POST `/api/registrations`

**Business Rules**:
- User can only register for themselves
- Automatically sets userId to authenticated user

### PATCH `/app/registrations/:id/cancel`
**Description**: Cancel own registration

**Business Rules**:
- User can only cancel their own registrations
- Cannot cancel confirmed registrations close to event start (TBD)

## Registration Status Flow
```
pending → confirmed → (check-in allowed)
pending → rejected
pending → cancelled
confirmed → cancelled
```

## Business Rules
- One registration per user per event
- Only confirmed registrations allow check-in
- Admins can manage all registrations
- Students can only manage their own registrations
