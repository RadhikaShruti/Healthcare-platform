CREATE TABLE clinic_admin_map (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  admin_id  UUID NOT NULL REFERENCES clinic_admins(id) ON DELETE CASCADE,

  role VARCHAR(50) DEFAULT 'admin',

  created_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE (clinic_id, admin_id)
);

-- Indexes
CREATE INDEX idx_map_admin_id ON clinic_admin_map(admin_id);
CREATE INDEX idx_map_clinic_id ON clinic_admin_map(clinic_id);