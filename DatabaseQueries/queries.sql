


-- Function to auto-update updated_at column
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;












CREATE TABLE clinic_admins (
  id SERIAL PRIMARY KEY,
  full_name TEXT,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE clinics (
  id SERIAL PRIMARY KEY,

  -- Relation
  admin_id INTEGER REFERENCES clinic_admins(id) ON DELETE CASCADE,

  -- Step 1
  name TEXT,
  clinic_type TEXT,
  specialties TEXT[],
  description TEXT,
  year_established INTEGER,

  -- Step 2
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,
  maps_link TEXT,
  latitude TEXT,
  longitude TEXT,

  -- Step 3
  phone_primary TEXT,
  phone_alternate TEXT,
  email TEXT,
  website TEXT,

  -- Step 4 (Legal)
  registration_number TEXT,
  registration_authority TEXT,
  gst_number TEXT,
  certificate_url TEXT,

  -- Step 5 (Services)
  consultation_modes TEXT[],
  working_days TEXT[],
  opening_time TEXT,
  closing_time TEXT,
  emergency_available BOOLEAN,
  payment_modes TEXT[],

  -- Step 6 (Media)
  logo_url TEXT,
  image_urls TEXT[],

  -- Status tracking
  registration_step INTEGER DEFAULT 1,
  status TEXT DEFAULT 'draft',

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



select * from clinics;
select * from clinic_admins;
select * from patients;



















