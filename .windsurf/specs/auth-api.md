# Authentication API Specification

## User Roles
- **admin**: Dashboard access, manages all data
- **student**: App access, can register for events, check-in
- **ambassador**: App access + teaching capabilities, completed 4 modules

## Dashboard API (`/api/auth`)

### POST `/api/auth/login`
**Description**: Admin login (username + password)

**Request Body**:
```json
{
  "username": "string (required)",
  "password": "string (required)"
}
```

**Response**:
```json
{
  "data": {
    "accessToken": "jwt-token",
    "refreshToken": "refresh-token",
    "user": {
      "id": "uuid",
      "username": "string",
      "email": "string",
      "role": "admin"
    }
  }
}
```

**Validation Rules**:
- Username required
- Password required
- Only admin role allowed

### POST `/api/auth/refresh`
**Description**: Refresh access token

**Request Body**:
```json
{
  "refreshToken": "string (required)"
}
```

**Response**:
```json
{
  "data": {
    "accessToken": "jwt-token",
    "refreshToken": "refresh-token"
  }
}
```

### POST `/api/auth/logout`
**Description**: Logout admin

**Request Headers**:
```
Authorization: Bearer <access_token>
```

## Mobile App API (`/app/auth`)

### POST `/app/auth/login`
**Description**: Student/Ambassador login (username + password)

**Request Body**:
```json
{
  "username": "string (required)",
  "password": "string (required)"
}
```

**Response**:
```json
{
  "data": {
    "accessToken": "jwt-token",
    "refreshToken": "refresh-token",
    "user": {
      "id": "uuid",
      "username": "string",
      "email": "string",
      "role": "student|ambassador",
      "profile": {
        "fullName": "string",
        "avatarUrl": "string",
        "phone": "string"
      }
    }
  }
}
```

### POST `/app/auth/google`
**Description**: Google OAuth login

**Request Body**:
```json
{
  "idToken": "string (required)"
}
```

**Response**:
```json
{
  "data": {
    "accessToken": "jwt-token",
    "refreshToken": "refresh-token",
    "user": {
      "id": "uuid",
      "email": "string",
      "role": "student|ambassador",
      "profile": {
        "fullName": "string",
        "avatarUrl": "string"
      }
    }
  }
}
```

**Business Rules**:
- If Google email exists, login existing user
- If new email, create new user with student role
- Google users don't have password

### POST `/app/auth/register`
**Description**: Register new student

**Request Body**:
```json
{
  "username": "string (required)",
  "email": "string (required)",
  "password": "string (required)",
  "fullName": "string (optional)",
  "phone": "string (optional)"
}
```

**Response**:
```json
{
  "data": {
    "accessToken": "jwt-token",
    "refreshToken": "refresh-token",
    "user": {
      "id": "uuid",
      "username": "string",
      "email": "string",
      "role": "student"
    }
  }
}
```

**Validation Rules**:
- Username unique
- Email unique
- Password minimum 8 characters
- Default role: student

### POST `/app/auth/refresh`
**Description**: Refresh access token

**Request Body**:
```json
{
  "refreshToken": "string (required)"
}
```

### POST `/app/auth/logout`
**Description**: Logout user

**Request Headers**:
```
Authorization: Bearer <access_token>
```

## Ambassador Features

### GET `/app/ambassador/profile`
**Description**: Get ambassador profile

**Response**:
```json
{
  "data": {
    "id": "uuid",
    "fullName": "string",
    "avatarUrl": "string",
    "bio": "string",
    "specialties": ["string"],
    "diplomaEarnedAt": "ISO datetime",
    "teachingEvents": [
      {
        "eventId": "uuid",
        "title": "string",
        "date": "ISO datetime"
      }
    ]
  }
}
```

**Business Rules**:
- Only accessible by ambassadors
- Shows teaching history
- Displays specialties

## Token Management
- Access tokens expire in 15 minutes
- Refresh tokens expire in 7 days
- Tokens stored in database
- Revoked on logout

## Security
- Passwords hashed with bcrypt
- JWT signed with secret key
- Google OAuth 2.0
- Rate limiting on login attempts
