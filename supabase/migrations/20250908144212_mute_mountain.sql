/*
  # Fix RLS policies for projects table

  1. Security Updates
    - Add INSERT policy for authenticated users to create projects
    - Add SELECT policy for authenticated users to read their own projects
    - Add UPDATE policy for authenticated users to modify their own projects
    - Add user_id column to track project ownership

  2. Changes
    - Add user_id column with foreign key to auth.users
    - Create comprehensive RLS policies for all CRUD operations
    - Set default value for user_id to current authenticated user
*/

-- Add user_id column to track project ownership
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE public.projects ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Set default value for user_id to current authenticated user
ALTER TABLE public.projects ALTER COLUMN user_id SET DEFAULT auth.uid();

-- Update existing rows to have a user_id (if any exist without one)
UPDATE public.projects SET user_id = auth.uid() WHERE user_id IS NULL;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can read own projects" ON public.projects;
DROP POLICY IF EXISTS "Users can insert own projects" ON public.projects;
DROP POLICY IF EXISTS "Users can update own projects" ON public.projects;
DROP POLICY IF EXISTS "Users can delete own projects" ON public.projects;

-- Create comprehensive RLS policies
CREATE POLICY "Users can read own projects"
  ON public.projects
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own projects"
  ON public.projects
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects"
  ON public.projects
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects"
  ON public.projects
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Ensure RLS is enabled
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;