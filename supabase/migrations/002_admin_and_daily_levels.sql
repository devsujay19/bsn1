-- Supabase Migration 002: Admin Authorization & Daily Levels System
-- Brand: InfoVibex Edge

-- 1. Admin Users Authorization Table
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc'::text, NOW())
);

COMMENT ON TABLE public.admin_users IS 'Authorized administrators allowed to access InfoVibex Edge Admin Console and sensitive tables.';

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Allow an authenticated user to verify ONLY their own admin membership row
DROP POLICY IF EXISTS "Admins can read own membership" ON public.admin_users;
CREATE POLICY "Admins can read own membership"
ON public.admin_users
FOR SELECT
TO authenticated
USING (
    user_id = auth.uid()
    OR lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
);

-- Allow authenticated user to bind their user_id on first login if email matches an active pre-registered admin
DROP POLICY IF EXISTS "Admins can bind own user_id" ON public.admin_users;
CREATE POLICY "Admins can bind own user_id"
ON public.admin_users
FOR UPDATE
TO authenticated
USING (
    lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    AND user_id IS NULL
    AND is_active = true
)
WITH CHECK (
    user_id = auth.uid()
    AND lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
);

DROP POLICY IF EXISTS "Service role full access on admin_users" ON public.admin_users;
CREATE POLICY "Service role full access on admin_users"
ON public.admin_users
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- 2. Security Definer Helper Function for RLS
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.admin_users
        WHERE is_active = true
          AND (
              user_id = auth.uid()
              OR lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
          )
    );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated, service_role;

-- 3. Daily Levels Table (Multi-instrument, Multi-date, Versioned, Draft/Published/Archived)
CREATE TABLE IF NOT EXISTS public.daily_levels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- Publication Info
    publication_date DATE NOT NULL,
    instrument TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    version INTEGER NOT NULL DEFAULT 1,
    -- Market Direction
    market_bias TEXT NOT NULL CHECK (market_bias IN ('Bullish', 'Bearish', 'Sideways', 'Neutral')),
    market_outlook TEXT,
    market_commentary TEXT,
    -- Important Market Levels
    immediate_support NUMERIC,
    strong_support NUMERIC,
    additional_supports JSONB NOT NULL DEFAULT '[]'::jsonb,
    immediate_resistance NUMERIC,
    strong_resistance NUMERIC,
    additional_resistances JSONB NOT NULL DEFAULT '[]'::jsonb,
    -- Trading Strategy
    entry_zone TEXT,
    target_1 NUMERIC,
    target_2 NUMERIC,
    target_3 NUMERIC,
    stop_loss NUMERIC,
    invalidation_level NUMERIC,
    risk_reward TEXT,
    -- Additional Information
    important_observations TEXT,
    market_conditions TEXT,
    risk_management_notes TEXT,
    additional_instructions TEXT,
    reference_image_url TEXT,
    -- Audit & Timestamps
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc'::text, NOW()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc'::text, NOW()),
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_daily_levels_status_date
    ON public.daily_levels (status, publication_date DESC, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_daily_levels_instrument_date
    ON public.daily_levels (instrument, publication_date DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_daily_levels_unique_version
    ON public.daily_levels (publication_date, instrument, version);

-- Auto-update updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    IF NEW.status = 'published' AND (OLD.status IS DISTINCT FROM 'published' OR NEW.published_at IS NULL) THEN
        NEW.published_at = TIMEZONE('utc'::text, NOW());
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_daily_levels_updated_at ON public.daily_levels;
CREATE TRIGGER trg_daily_levels_updated_at
BEFORE UPDATE ON public.daily_levels
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

-- Auto-set published_at on insert if inserted directly as published
CREATE OR REPLACE FUNCTION public.set_daily_levels_insert_defaults()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.status = 'published' AND NEW.published_at IS NULL THEN
        NEW.published_at = TIMEZONE('utc'::text, NOW());
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_daily_levels_insert_defaults ON public.daily_levels;
CREATE TRIGGER trg_daily_levels_insert_defaults
BEFORE INSERT ON public.daily_levels
FOR EACH ROW
EXECUTE FUNCTION public.set_daily_levels_insert_defaults();

-- Enable RLS on daily_levels
ALTER TABLE public.daily_levels ENABLE ROW LEVEL SECURITY;

-- Public can ONLY read published levels (Drafts & Archived remain private)
DROP POLICY IF EXISTS "Public can read published daily levels" ON public.daily_levels;
CREATE POLICY "Public can read published daily levels"
ON public.daily_levels
FOR SELECT
TO anon, authenticated
USING (status = 'published');

-- Authorized admins have full CRUD access to daily_levels
DROP POLICY IF EXISTS "Admins have full access to daily levels" ON public.daily_levels;
CREATE POLICY "Admins have full access to daily levels"
ON public.daily_levels
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Service role full access to daily levels" ON public.daily_levels;
CREATE POLICY "Service role full access to daily levels"
ON public.daily_levels
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- 4. Optional Storage Bucket for Level Reference Charts
INSERT INTO storage.buckets (id, name, public)
VALUES ('level-charts', 'level-charts', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read level charts" ON storage.objects;
CREATE POLICY "Public read level charts"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'level-charts');

DROP POLICY IF EXISTS "Admins upload level charts" ON storage.objects;
CREATE POLICY "Admins upload level charts"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'level-charts' AND public.is_admin());

DROP POLICY IF EXISTS "Admins delete level charts" ON storage.objects;
CREATE POLICY "Admins delete level charts"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'level-charts' AND public.is_admin());
