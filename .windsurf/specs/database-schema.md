# Database Schema

## Tables

### profiles
```sql
- id: CHAR(36) PRIMARY KEY
- full_name: TEXT NULLABLE
- avatar_url: TEXT NULLABLE
- phone: TEXT NULLABLE
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

### user_roles
```sql
- id: CHAR(36) PRIMARY KEY
- user_id: CHAR(36) REFERENCES profiles(id) ON DELETE CASCADE
- role: ENUM('admin', 'student')
- UNIQUE(user_id, role)
```

### events
```sql
- id: CHAR(36) PRIMARY KEY
- title: TEXT NOT NULL
- module_number: SMALLINT (1-4)
- description: TEXT NULLABLE
- cover_image_url: TEXT NULLABLE
- location_name: TEXT NOT NULL
- address: TEXT NOT NULL
- latitude: DECIMAL(10,7)
- longitude: DECIMAL(10,7)
- starts_at: TIMESTAMP
- ends_at: TIMESTAMP
- capacity: INT NULLABLE
- price_cents: INT DEFAULT 0
- qr_secret: TEXT
- checkin_radius_meters: INT DEFAULT 200
- created_at: TIMESTAMP
```

### registrations
```sql
- id: CHAR(36) PRIMARY KEY
- user_id: CHAR(36) REFERENCES profiles(id) ON DELETE CASCADE
- event_id: CHAR(36) REFERENCES events(id) ON DELETE CASCADE
- status: ENUM('pending', 'confirmed', 'rejected', 'cancelled')
- notes: TEXT NULLABLE
- requested_at: TIMESTAMP
- confirmed_at: TIMESTAMP NULLABLE
- UNIQUE(user_id, event_id)
```

### checkins
```sql
- id: CHAR(36) PRIMARY KEY
- user_id: CHAR(36) REFERENCES profiles(id) ON DELETE CASCADE
- event_id: CHAR(36) REFERENCES events(id) ON DELETE CASCADE
- checked_in_at: TIMESTAMP
- latitude: DECIMAL(10,7) NULLABLE
- longitude: DECIMAL(10,7) NULLABLE
- method: TEXT DEFAULT 'qr'
- UNIQUE(user_id, event_id)
```

### event_photos
```sql
- id: CHAR(36) PRIMARY KEY
- event_id: CHAR(36) REFERENCES events(id) ON DELETE CASCADE
- photo_url: TEXT NOT NULL
- caption: TEXT NULLABLE
- created_at: TIMESTAMP
```

### products
```sql
- id: CHAR(36) PRIMARY KEY
- name: TEXT NOT NULL
- description: TEXT NULLABLE
- category: ENUM('apparel', 'accessories', 'drinkware')
- price_cents: INT
- image_url: TEXT NOT NULL
- in_stock: BOOLEAN DEFAULT TRUE
- created_at: TIMESTAMP
```

## Relationships
- profiles → auth_users (1:1)
- auth_users → profiles (1:1)
- profiles → registrations (1:N)
- profiles → checkins (1:N)
- events → registrations (1:N)
- events → checkins (1:N)
- events → event_photos (1:N)
- products (standalone)

## Constraints
- All foreign keys have CASCADE delete
- Unique constraints prevent duplicates
- Check constraints validate data ranges
- Default values for optional fields
