-- Run this in Supabase SQL Editor if tables already exist

-- Add missing columns to users
ALTER TABLE users ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS verichain_id TEXT UNIQUE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS hashed_password TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_invited BOOLEAN DEFAULT FALSE;

-- Add certificate_cid to credentials
ALTER TABLE credentials ADD COLUMN IF NOT EXISTS certificate_cid TEXT;
ALTER TABLE credentials ADD COLUMN IF NOT EXISTS metadata_cid TEXT;
ALTER TABLE credentials ADD COLUMN IF NOT EXISTS tx_hash TEXT;

-- New tables
CREATE TABLE IF NOT EXISTS wallet_keystore (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  wallet_address TEXT NOT NULL,
  encrypted_key TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS issuance_campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT,
  certificate_type TEXT,
  audience_type TEXT,
  template_url TEXT,
  signature_url TEXT,
  field_mapping JSONB DEFAULT '{}',
  status TEXT DEFAULT 'draft',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS issued_credentials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id TEXT,
  campaign_id TEXT,
  credential_name TEXT,
  certificate_url TEXT,
  certificate_cid TEXT,
  metadata_cid TEXT,
  status TEXT DEFAULT 'issued',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS upload_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  total_students INT,
  created_users INT,
  existing_users INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS saved_candidates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_wallet TEXT,
  candidate_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS institution_id UUID;

CREATE TABLE IF NOT EXISTS audit_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  credential_id TEXT,
  event_type TEXT,
  actor TEXT,
  details TEXT,
  tx_hash TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS invitations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT,
  token TEXT UNIQUE,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
