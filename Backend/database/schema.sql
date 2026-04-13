-- ============================================================
-- CARELY HEALTH PLATFORM — DATABASE SCHEMA
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS postgis; -- optional, for geo queries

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

-- ------------------------------------------------------------
-- CLINICS
-- ------------------------------------------------------------
CREATE TABLE clinics (
  id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Step 1: Basic Info
  name                    VARCHAR(255) NOT NULL,
  clinic_type             VARCHAR(100) NOT NULL,
  specialties             TEXT[] DEFAULT '{}',
  description             TEXT,
  year_established        SMALLINT,

  -- Step 2: Location
  address_line1           VARCHAR(255) NOT NULL,
  address_line2           VARCHAR(255),
  city                    VARCHAR(100) NOT NULL,
  state                   VARCHAR(100) NOT NULL,
  pincode                 VARCHAR(10) NOT NULL,
  maps_link               TEXT,
  latitude                DECIMAL(10, 8),
  longitude               DECIMAL(11, 8),

  -- Step 3: Contact
  phone_primary           VARCHAR(20) NOT NULL,
  phone_alternate         VARCHAR(20),
  email                   VARCHAR(255) NOT NULL,
  website                 VARCHAR(255),

  -- Step 4: Legal
  registration_number     VARCHAR(100) NOT NULL,
  registration_authority  VARCHAR(150) NOT NULL,
  gst_number              VARCHAR(20),
  certificate_url         TEXT,

  -- Step 5: Services & Hours
  consultation_modes      TEXT[] DEFAULT '{}',
  working_days            TEXT[] DEFAULT '{}',
  opening_time            TIME,
  closing_time            TIME,
  emergency_available     VARCHAR(50) DEFAULT 'No',
  payment_modes           TEXT[] DEFAULT '{}',

  -- Step 6: Media
  logo_url                TEXT,
  image_urls              TEXT[] DEFAULT '{}',

  -- Meta
  status                  VARCHAR(30) DEFAULT 'pending_review',
  registration_step       SMALLINT DEFAULT 1,
  is_active               BOOLEAN DEFAULT FALSE,
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  updated_at              TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------
-- INDEXES
-- ------------------------------------------------------------
-- CREATE INDEX idx_clinics_admin_id   ON clinics(admin_id);
CREATE INDEX idx_clinics_city       ON clinics(city);
CREATE INDEX idx_clinics_status     ON clinics(status);
CREATE INDEX idx_clinics_specialties ON clinics USING GIN(specialties);

-- ------------------------------------------------------------
-- UPDATED_AT TRIGGER
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_clinic_admins_updated
  BEFORE UPDATE ON clinic_admins
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_clinics_updated
  BEFORE UPDATE ON clinics
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
