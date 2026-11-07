-- Supabase Migration: Create contact_submissions table with Row Level Security (RLS)
-- Brand: InfoVibex Trader

CREATE TABLE IF NOT EXISTS public.contact_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Comment on table and columns for documentation
COMMENT ON TABLE public.contact_submissions IS 'Stores user contact and VIP enquiry submissions for InfoVibex Trader.';
COMMENT ON COLUMN public.contact_submissions.id IS 'Unique identifier for submission';
COMMENT ON COLUMN public.contact_submissions.full_name IS 'Full name of the enquirer';
COMMENT ON COLUMN public.contact_submissions.email IS 'Contact email address';
COMMENT ON COLUMN public.contact_submissions.phone IS 'Optional contact telephone or WhatsApp number';
COMMENT ON COLUMN public.contact_submissions.subject IS 'Enquiry category (e.g. VIP Membership, General Enquiry)';
COMMENT ON COLUMN public.contact_submissions.message IS 'Enquiry content / message';
COMMENT ON COLUMN public.contact_submissions.created_at IS 'UTC timestamp when enquiry was submitted';

-- Enable Row Level Security (RLS)
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- 1. Allow anonymous/public visitors to INSERT enquiries
CREATE POLICY "Allow anonymous users to insert contact submissions"
ON public.contact_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
    char_length(full_name) > 1 AND
    char_length(email) > 4 AND
    position('@' in email) > 1 AND
    char_length(message) > 5
);

-- 2. Explicitly prevent anonymous users from SELECTing (reading) submissions
CREATE POLICY "Disallow public read access on contact submissions"
ON public.contact_submissions
FOR SELECT
TO anon
USING (false);

-- 3. Explicitly prevent anonymous users from UPDATE / DELETE
CREATE POLICY "Disallow public update on contact submissions"
ON public.contact_submissions
FOR UPDATE
TO anon
USING (false);

CREATE POLICY "Disallow public delete on contact submissions"
ON public.contact_submissions
FOR DELETE
TO anon
USING (false);

-- 4. Allow authenticated service_role / admins full management access
CREATE POLICY "Allow service role full access"
ON public.contact_submissions
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);
