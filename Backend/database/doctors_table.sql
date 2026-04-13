-- ============================================================
-- ADD TO: database/schema.sql
-- DOCTORS TABLE
-- ============================================================

-- CREATE OR REPLACE FUNCTION update_updated_at()
-- RETURNS TRIGGER AS $$
-- BEGIN
--   NEW.updated_at = NOW();
--   RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql;

CREATE TABLE doctors (
  id                          UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id                   UUID    NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,

  -- Step 1: Basic Info
  full_name                   VARCHAR(150) NOT NULL,
  gender                      VARCHAR(20),
  date_of_birth               DATE,
  phone                       VARCHAR(20) NOT NULL,
  email                       VARCHAR(255) NOT NULL,
  profile_photo_url           TEXT,

  -- Step 2: Professional Details
  qualification               VARCHAR(150) NOT NULL,
  specialization              VARCHAR(100) NOT NULL,
  experience_years            SMALLINT,
  medical_registration_number VARCHAR(100) NOT NULL,
  medical_council             VARCHAR(150),

  -- Step 3: Availability
  working_days                TEXT[]   DEFAULT '{}',
  start_time                  TIME,
  end_time                    TIME,
  slot_duration               SMALLINT DEFAULT 15,
  break_time                  VARCHAR(100),
  consultation_fee            DECIMAL(10,2),

  -- Step 4: Additional
  bio                         TEXT,
  languages_spoken            VARCHAR(255),
  awards                      TEXT,

  -- Status
  is_active                   BOOLEAN DEFAULT TRUE,
  created_at                  TIMESTAMPTZ DEFAULT NOW(),
  updated_at                  TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(clinic_id, email)
);

CREATE INDEX idx_doctors_clinic_id      ON doctors(clinic_id);
CREATE INDEX idx_doctors_specialization ON doctors(specialization);
CREATE INDEX idx_doctors_is_active      ON doctors(is_active);

CREATE TRIGGER trg_doctors_updated
  BEFORE UPDATE ON doctors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
