-- ============================================================
-- VeriChain Nexus — Migration v2
-- Run this in Supabase SQL Editor
-- ============================================================

-- 0. Create audit_events table (credential lifecycle tracking)
CREATE TABLE IF NOT EXISTS audit_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  credential_id TEXT,
  event_type TEXT,
  actor TEXT,
  details TEXT,
  tx_hash TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 1. Create saved_candidates table (for employer verification portal)
CREATE TABLE IF NOT EXISTS saved_candidates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_wallet TEXT,
  candidate_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Add institution_id to users (for direct student-institution association)
ALTER TABLE users ADD COLUMN IF NOT EXISTS institution_id UUID REFERENCES institutions(id);

-- 3. Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_saved_candidates_employer ON saved_candidates(employer_wallet);
CREATE INDEX IF NOT EXISTS idx_saved_candidates_candidate ON saved_candidates(candidate_id);
CREATE INDEX IF NOT EXISTS idx_users_institution ON users(institution_id);
