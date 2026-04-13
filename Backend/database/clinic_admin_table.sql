-- ------------------------------------------------------------
-- CLINIC ADMINS (login accounts)
-- ------------------------------------------------------------
CREATE TABLE clinic_admins (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name        VARCHAR(150) NOT NULL,
  email            VARCHAR(255) UNIQUE NOT NULL,
  phone            VARCHAR(20) NOT NULL,
  password_hash    TEXT NOT NULL,
  is_verified      BOOLEAN DEFAULT FALSE,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);