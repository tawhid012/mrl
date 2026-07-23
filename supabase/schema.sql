-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  country TEXT NOT NULL,
  experience TEXT NOT NULL,
  goal TEXT NOT NULL,
  status TEXT DEFAULT 'new' NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up Row Level Security (RLS)
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (so the contact form works without login)
CREATE POLICY "Allow public inserts" ON public.leads FOR INSERT WITH CHECK (true);

-- Only authenticated admins can view or update leads
CREATE POLICY "Allow authenticated full access" ON public.leads FOR ALL USING (auth.role() = 'authenticated');
