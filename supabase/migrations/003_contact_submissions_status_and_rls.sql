-- Supabase Migration 003: Contact Submissions Status, Notes, Admin RLS & Realtime
-- Brand: InfoVibex Edge

-- Add status, admin_notes, updated_at to existing contact_submissions table
ALTER TABLE public.contact_submissions
    ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'New'
    CHECK (status IN ('New', 'In Progress', 'Replied', 'Closed'));

ALTER TABLE public.contact_submissions
    ADD COLUMN IF NOT EXISTS admin_notes TEXT;

ALTER TABLE public.contact_submissions
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc'::text, NOW());

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status_created
    ON public.contact_submissions (status, created_at DESC);

-- Auto-update updated_at on contact_submissions
CREATE OR REPLACE FUNCTION public.set_contact_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_contact_submissions_updated_at ON public.contact_submissions;
CREATE TRIGGER trg_contact_submissions_updated_at
BEFORE UPDATE ON public.contact_submissions
FOR EACH ROW
EXECUTE FUNCTION public.set_contact_updated_at();

-- Ensure RLS is active
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Public remains strictly blocked from reading, updating, or deleting
DROP POLICY IF EXISTS "Disallow public read access on contact submissions" ON public.contact_submissions;
CREATE POLICY "Disallow public read access on contact submissions"
ON public.contact_submissions
FOR SELECT
TO anon
USING (false);

-- Non-admin authenticated users also cannot read/modify enquiries
DROP POLICY IF EXISTS "Admins can read contact submissions" ON public.contact_submissions;
CREATE POLICY "Admins can read contact submissions"
ON public.contact_submissions
FOR SELECT
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update contact submissions" ON public.contact_submissions;
CREATE POLICY "Admins can update contact submissions"
ON public.contact_submissions
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete contact submissions" ON public.contact_submissions;
CREATE POLICY "Admins can delete contact submissions"
ON public.contact_submissions
FOR DELETE
TO authenticated
USING (public.is_admin());

-- Enable Realtime on both tables if publication exists
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
        BEGIN
            ALTER PUBLICATION supabase_realtime ADD TABLE public.contact_submissions;
        EXCEPTION WHEN duplicate_object THEN NULL;
        END;
        BEGIN
            ALTER PUBLICATION supabase_realtime ADD TABLE public.daily_levels;
        EXCEPTION WHEN duplicate_object THEN NULL;
        END;
    END IF;
END
$$;
