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
  role TEXT,
  is_active BOOLEAN DEFAULT TRUE,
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
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  credential_name TEXT,
  issuer_id TEXT,
  owner_id TEXT,
  ipfs_cid TEXT,
  blockchain_hash TEXT,
  status TEXT DEFAULT 'active',  -- active | revoked | expired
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
-- Indexes for performance
-- ============================================================
CREATE INDEX idx_users_wallet ON users(wallet_address);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_credentials_owner ON credentials(owner_id);
CREATE INDEX idx_credentials_issuer ON credentials(issuer_id);
CREATE INDEX idx_verifications_credential ON verifications(credential_id);
CREATE INDEX idx_shares_credential ON shares(credential_id);
