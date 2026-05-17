-- MySQL 8.0 compatible schema for Gangah App
-- Note: MySQL doesn't support Row Level Security (RLS) like PostgreSQL
-- Application-level security must be implemented instead

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Profiles table
CREATE TABLE IF NOT EXISTS `profiles` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `full_name` TEXT,
  `avatar_url` TEXT,
  `phone` TEXT,
  `diploma_earned_at` TIMESTAMP NULL,
  `bio` TEXT,
  `specialties` JSON,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_profiles_id` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Auth users table
CREATE TABLE IF NOT EXISTS `auth_users` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `profile_id` CHAR(36),
  `auth_provider` ENUM('local', 'google') NOT NULL DEFAULT 'local',
  `provider_user_id` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255),
  `role` ENUM('admin', 'student', 'ambassador') NOT NULL DEFAULT 'student',
  `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_login_at` TIMESTAMP NULL,
  UNIQUE KEY `unique_provider_user` (`provider_user_id`, `auth_provider`),
  INDEX `idx_auth_users_email` (`email`),
  INDEX `idx_auth_users_role` (`role`),
  CONSTRAINT `fk_auth_users_profile_id` FOREIGN KEY (`profile_id`) REFERENCES `profiles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Events table
CREATE TABLE IF NOT EXISTS `events` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `title` TEXT NOT NULL,
  `module_number` SMALLINT NOT NULL CHECK (`module_number` BETWEEN 1 AND 4),
  `description` TEXT,
  `cover_image_url` TEXT,
  `location_name` TEXT NOT NULL,
  `address` TEXT NOT NULL,
  `latitude` DECIMAL(10,7) NOT NULL,
  `longitude` DECIMAL(10,7) NOT NULL,
  `starts_at` TIMESTAMP NOT NULL,
  `ends_at` TIMESTAMP NOT NULL,
  `capacity` INT,
  `price_cents` INT NOT NULL DEFAULT 0,
  `qr_secret` TEXT NOT NULL,
  `checkin_radius_meters` INT NOT NULL DEFAULT 200,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_events_module` (`module_number`),
  INDEX `idx_events_starts_at` (`starts_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Registrations table
CREATE TABLE IF NOT EXISTS `registrations` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `user_id` CHAR(36) NOT NULL,
  `event_id` CHAR(36) NOT NULL,
  `status` ENUM('pending', 'confirmed', 'rejected', 'cancelled') NOT NULL DEFAULT 'pending',
  `notes` TEXT,
  `requested_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `confirmed_at` TIMESTAMP NULL,
  UNIQUE KEY `unique_user_event` (`user_id`, `event_id`),
  INDEX `idx_registrations_user_id` (`user_id`),
  INDEX `idx_registrations_event_id` (`event_id`),
  INDEX `idx_registrations_status` (`status`),
  CONSTRAINT `fk_registrations_user_id` FOREIGN KEY (`user_id`) REFERENCES `auth_users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_registrations_event_id` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Check-ins table
CREATE TABLE IF NOT EXISTS `checkins` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `user_id` CHAR(36) NOT NULL,
  `event_id` CHAR(36) NOT NULL,
  `checked_in_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `latitude` DECIMAL(10,7),
  `longitude` DECIMAL(10,7),
  `method` VARCHAR(50) NOT NULL DEFAULT 'qr',
  UNIQUE KEY `unique_user_event_checkin` (`user_id`, `event_id`),
  INDEX `idx_checkins_user_id` (`user_id`),
  INDEX `idx_checkins_event_id` (`event_id`),
  CONSTRAINT `fk_checkins_user_id` FOREIGN KEY (`user_id`) REFERENCES `auth_users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_checkins_event_id` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Event photos table
CREATE TABLE IF NOT EXISTS `event_photos` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `event_id` CHAR(36) NOT NULL,
  `photo_url` TEXT NOT NULL,
  `caption` TEXT,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_event_photos_event_id` (`event_id`),
  CONSTRAINT `fk_event_photos_event_id` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Products table
CREATE TABLE IF NOT EXISTS `products` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `name` TEXT NOT NULL,
  `description` TEXT,
  `category` ENUM('apparel', 'accessories', 'drinkware') NOT NULL,
  `price_cents` INT NOT NULL,
  `image_url` TEXT NOT NULL,
  `in_stock` BOOLEAN NOT NULL DEFAULT TRUE,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_products_category` (`category`),
  INDEX `idx_products_in_stock` (`in_stock`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
