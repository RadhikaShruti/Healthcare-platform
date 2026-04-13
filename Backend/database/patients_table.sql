-- ============================================================
-- ADD TO: database/schema.sql
-- PATIENTS TABLE
-- ============================================================

CREATE TABLE patients (
  id                UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Core identity
  full_name         VARCHAR(150)  NOT NULL,
  email             VARCHAR(255)  UNIQUE NOT NULL,
  phone             VARCHAR(20)   NOT NULL,
  password_hash     TEXT          NOT NULL,

  -- Profile (filled later from dashboard)
  date_of_birth     DATE,
  gender            VARCHAR(20),
  blood_group       VARCHAR(5),
  profile_photo_url TEXT,

  -- Address (optional — for nearby clinic search)
  address_line1     VARCHAR(255),
  city              VARCHAR(100),
  state             VARCHAR(100),
  pincode           VARCHAR(10),

  -- Account status
  is_verified       BOOLEAN       DEFAULT FALSE,
  is_active         BOOLEAN       DEFAULT TRUE,

  -- Timestamps
  last_login_at     TIMESTAMPTZ,
  created_at        TIMESTAMPTZ   DEFAULT NOW(),
  updated_at        TIMESTAMPTZ   DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_patients_email  ON patients(email);
CREATE INDEX idx_patients_phone  ON patients(phone);
CREATE INDEX idx_patients_city   ON patients(city);

-- Updated_at trigger (reuses the function already defined in schema.sql)
CREATE TRIGGER trg_patients_updated
  BEFORE UPDATE ON patients
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
