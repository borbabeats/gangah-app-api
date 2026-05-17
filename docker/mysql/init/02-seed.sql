-- Seed data for Gangah App
SET NAMES utf8mb4;

-- Insert sample profiles
INSERT INTO `profiles` (`id`, `full_name`, `avatar_url`, `phone`, `created_at`, `updated_at`) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Admin User', 'https://example.com/admin.jpg', '+5511999999999', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440001', 'Student User', 'https://example.com/student.jpg', '+5511988888888', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440002', 'Ambassador User', 'https://example.com/ambassador.jpg', '+5511977777777', NOW(), NOW());

-- Insert auth users with real password hashes (password: password123)
INSERT INTO `auth_users` (`id`, `profile_id`, `auth_provider`, `provider_user_id`, `email`, `password_hash`, `role`, `is_active`, `created_at`) VALUES
('660e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440000', 'local', 'admin', 'admin@gangah.com', '$2b$10$C1ZvLvTPTlOHbTBCM5TjOusroJAG0inEOgidEY0iZYoLvVhyM5TKi', 'admin', TRUE, NOW()),
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'local', 'student', 'student@gangah.com', '$2b$10$C1ZvLvTPTlOHbTBCM5TjOusroJAG0inEOgidEY0iZYoLvVhyM5TKi', 'student', TRUE, NOW()),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'local', 'ambassador', 'ambassador@gangah.com', '$2b$10$C1ZvLvTPTlOHbTBCM5TjOusroJAG0inEOgidEY0iZYoLvVhyM5TKi', 'ambassador', TRUE, NOW());

-- Update ambassador profile with diploma and specialties
UPDATE `profiles` SET 
  `diploma_earned_at` = '2024-09-01 18:00:00',
  `bio` = 'Embaixador especializado em percussão e improvisação',
  `specialties` = JSON_ARRAY('percussão', 'improvisação', 'ensino')
WHERE `id` = '550e8400-e29b-41d4-a716-446655440002';

-- Insert sample events
INSERT INTO `events` (
  `id`, `title`, `module_number`, `description`, `location_name`, `address`, 
  `latitude`, `longitude`, `starts_at`, `ends_at`, `capacity`, `price_cents`, 
  `cover_image_url`, `qr_secret`
) VALUES
(UUID(), 'Módulo 1 — Fundamentos do Gangah', 1, 'Introdução aos ritmos base, postura e respiração. Aula intensiva de 6h.', 'Estúdio Gangah Centro', 'Av. Paulista, 1000 — São Paulo, SP', -23.5614, -46.6558, DATE_ADD(NOW(), INTERVAL 20 DAY) + INTERVAL 9 HOUR, DATE_ADD(NOW(), INTERVAL 20 DAY) + INTERVAL 15 HOUR, 40, 35000, 'https://images.unsplash.com/photo-1535525153412-5a092d46af96?w=1200', HEX(UUID())),
(UUID(), 'Módulo 2 — Coreografia & Flow', 2, 'Sequências coreográficas, transições e conexão com a música.', 'Estúdio Gangah Vila Madalena', 'R. Aspicuelta, 250 — São Paulo, SP', -23.5544, -46.6896, DATE_ADD(NOW(), INTERVAL 90 DAY) + INTERVAL 9 HOUR, DATE_ADD(NOW(), INTERVAL 90 DAY) + INTERVAL 15 HOUR, 40, 35000, 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200', HEX(UUID())),
(UUID(), 'Módulo 3 — Performance & Palco', 3, 'Presença cênica, microfonia e construção de aulas próprias.', 'Estúdio Gangah Pinheiros', 'R. dos Pinheiros, 500 — São Paulo, SP', -23.5650, -46.6815, DATE_ADD(NOW(), INTERVAL 170 DAY) + INTERVAL 9 HOUR, DATE_ADD(NOW(), INTERVAL 170 DAY) + INTERVAL 15 HOUR, 40, 35000, 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=1200', HEX(UUID())),
(UUID(), 'Módulo 4 — Certificação Gangah', 4, 'Avaliação prática e formatura. Você sai instrutor(a) certificado(a).', 'Estúdio Gangah Centro', 'Av. Paulista, 1000 — São Paulo, SP', -23.5614, -46.6558, DATE_ADD(NOW(), INTERVAL 250 DAY) + INTERVAL 9 HOUR, DATE_ADD(NOW(), INTERVAL 250 DAY) + INTERVAL 15 HOUR, 40, 35000, 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200', HEX(UUID())),
(UUID(), 'Módulo 1 — Turma Anterior', 1, 'Turma já realizada — confira a galeria de fotos.', 'Estúdio Gangah Centro', 'Av. Paulista, 1000 — São Paulo, SP', -23.5614, -46.6558, DATE_SUB(NOW(), INTERVAL 60 DAY), DATE_SUB(NOW(), INTERVAL 60 DAY) + INTERVAL 6 HOUR, 40, 35000, 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=1200', HEX(UUID()));

-- Insert event photos for the past event
INSERT INTO `event_photos` (`id`, `event_id`, `photo_url`, `caption`)
SELECT UUID(), e.id, 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200', 'Aquecimento da turma'
FROM `events` e WHERE e.title = 'Módulo 1 — Turma Anterior'
UNION ALL
SELECT UUID(), e.id, 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200', 'Coreografia em grupo'
FROM `events` e WHERE e.title = 'Módulo 1 — Turma Anterior'
UNION ALL
SELECT UUID(), e.id, 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=1200', 'Foto oficial'
FROM `events` e WHERE e.title = 'Módulo 1 — Turma Anterior';

-- Insert sample products
INSERT INTO `products` (`id`, `name`, `description`, `category`, `price_cents`, `image_url`) VALUES
(UUID(), 'Camiseta Gangah Black', 'Algodão pima preto com logo dourado bordado.', 'apparel', 12900, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'),
(UUID(), 'Camiseta Gangah Gold', 'Algodão pima cru com tipografia dourada.', 'apparel', 12900, 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800'),
(UUID(), 'Boné Gangah Snapback', 'Boné estruturado preto com bordado dourado frontal.', 'accessories', 8900, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800'),
(UUID(), 'Boné Gangah Dad Hat', 'Boné cru, lavado, perfil baixo.', 'accessories', 7900, 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800'),
(UUID(), 'Garrafa Gangah 750ml', 'Garrafa térmica em aço, mantém gelado por 12h.', 'drinkware', 14900, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800'),
(UUID(), 'Garrafa Gangah 1L Gold', 'Edição limitada com gravação dourada.', 'drinkware', 17900, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800');

-- Insert ambassador sample data with diploma and specialties
INSERT INTO `profiles` (`id`, `name`, `email`, `phone`, `bio`, `specialties`, `diploma_earned_at`) VALUES
('550e8400-e29b-41d4-a716-446655440002', 'Ambassador Name', 'ambassador@example.com', '11912345678', 'Embaixador especializado em percussão e improvisação', JSON_ARRAY('percussão', 'improvisação', 'ensino'), '2024-09-01 18:00:00');
