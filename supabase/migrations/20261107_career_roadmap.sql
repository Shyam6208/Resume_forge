-- ==============================================================================
-- Migration: Career Roadmap Progress Tracking
-- Description: Stores user's active career roadmap selection and completed topic/project IDs
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.career_roadmap_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    career_path TEXT NOT NULL,
    completed_tasks JSONB NOT NULL DEFAULT '[]'::jsonb,
    last_active_phase TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT unique_user_career_path UNIQUE (user_id, career_path)
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.career_roadmap_progress ENABLE ROW LEVEL SECURITY;

-- Policy 1: Users can read only their own roadmap progress
CREATE POLICY "Users can view own roadmap progress"
    ON public.career_roadmap_progress
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

-- Policy 2: Users can insert their own roadmap progress
CREATE POLICY "Users can insert own roadmap progress"
    ON public.career_roadmap_progress
    FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

-- Policy 3: Users can update their own roadmap progress
CREATE POLICY "Users can update own roadmap progress"
    ON public.career_roadmap_progress
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Policy 4: Users can delete their own roadmap progress
CREATE POLICY "Users can delete own roadmap progress"
    ON public.career_roadmap_progress
    FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

-- Create fast lookup index
CREATE INDEX IF NOT EXISTS idx_career_roadmap_user_path 
    ON public.career_roadmap_progress (user_id, career_path);

