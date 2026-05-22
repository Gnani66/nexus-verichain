-- ============================================================
-- VeriChain Nexus — Supabase SQL to create all tables
-- Run this in Supabase SQL Editor after project creation
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. users
-- ============================================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE,
  wallet_address TEXT UNIQUE,
  name TEXT,
  role TEXT,
  verichain_id TEXT UNIQUE,
  hashed_password TEXT,
  status TEXT DEFAULT 'pending',   -- pending | active | invited
  is_active BOOLEAN DEFAULT TRUE,
  is_invited BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 2. institutions
-- ============================================================
CREATE TABLE institutions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  institution_name TEXT,
  website TEXT,
  wallet_address TEXT UNIQUE,
  institution_type TEXT,
  proof_url TEXT,
  status TEXT DEFAULT 'pending'  -- pending | approved | rejected
);

-- ============================================================
-- 3. credentials
-- ============================================================
CREATE TABLE credentials (
  id TEXT PRIMARY KEY,
  credential_name TEXT,
  issuer_id TEXT,
  owner_id TEXT,
  ipfs_cid TEXT,
  blockchain_hash TEXT,
  metadata_cid TEXT,
  certificate_cid TEXT,
  tx_hash TEXT,
  status TEXT DEFAULT 'issued',  -- issued | revoked | expired
  issue_date TIMESTAMPTZ DEFAULT NOW(),
  expiry_date TIMESTAMPTZ
);

-- ============================================================
-- 4. verifications (verification_logs)
-- ============================================================
CREATE TABLE verifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  verifier_id TEXT,
  credential_id TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 5. shares (share_links)
-- ============================================================
CREATE TABLE shares (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  credential_id TEXT,
  shared_with TEXT,
  shared_by TEXT,
  access_level TEXT,
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 6. wallet_keystore (embedded wallet private keys — demo only)
-- ============================================================
CREATE TABLE wallet_keystore (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  wallet_address TEXT NOT NULL,
  encrypted_key TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 7. saved_candidates (employer verification portal)
-- ============================================================
CREATE TABLE saved_candidates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_wallet TEXT,
  candidate_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 8. issuance_campaigns
-- ============================================================
CREATE TABLE issuance_campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT,
  certificate_type TEXT,
  audience_type TEXT,
  template_url TEXT,
  signature_url TEXT,
  field_mapping JSONB DEFAULT '{}',
  status TEXT DEFAULT 'draft',   -- draft | issued
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 9. issued_credentials
-- ============================================================
CREATE TABLE issued_credentials (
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

-- ============================================================
-- 10. upload_logs
-- ============================================================
CREATE TABLE upload_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  total_students INT,
  created_users INT,
  existing_users INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 11. invitations
-- ============================================================
CREATE TABLE invitations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT,
  token TEXT UNIQUE,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 12. audit_events (credential lifecycle tracking)
-- ============================================================
CREATE TABLE audit_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  credential_id TEXT,
  event_type TEXT,
  actor TEXT,
  details TEXT,
  tx_hash TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Indexes for performance
-- ============================================================
CREATE INDEX idx_users_wallet ON users(wallet_address);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_credentials_owner ON credentials(owner_id);
CREATE INDEX idx_credentials_issuer ON credentials(issuer_id);
CREATE INDEX idx_verifications_credential ON verifications(credential_id);
CREATE INDEX idx_shares_credential ON shares(credential_id);
CREATE INDEX idx_issued_credentials_student ON issued_credentials(student_id);
CREATE INDEX idx_issued_credentials_campaign ON issued_credentials(campaign_id);
CREATE INDEX idx_saved_candidates_employer ON saved_candidates(employer_wallet);
CREATE INDEX idx_saved_candidates_candidate ON saved_candidates(candidate_id);
CREATE INDEX idx_users_institution ON users(institution_id);
