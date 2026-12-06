-- Record actual outcomes for published daily mappings.
ALTER TABLE public.daily_levels
    ADD COLUMN IF NOT EXISTS outcome_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (outcome_status IN ('pending', 'successful', 'unsuccessful'));

ALTER TABLE public.daily_levels
    ADD COLUMN IF NOT EXISTS actual_outcome TEXT;

ALTER TABLE public.daily_levels
    ADD COLUMN IF NOT EXISTS result_points NUMERIC;

ALTER TABLE public.daily_levels
    ADD COLUMN IF NOT EXISTS realized_return_pct NUMERIC;

ALTER TABLE public.daily_levels
    ADD COLUMN IF NOT EXISTS outcome_updated_at TIMESTAMPTZ;

ALTER TABLE public.daily_levels
    ADD COLUMN IF NOT EXISTS outcome_updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_daily_levels_outcomes
    ON public.daily_levels (publication_date DESC, outcome_status)
    WHERE status = 'published' AND outcome_status <> 'pending';
