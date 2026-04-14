-- prompts table
CREATE TABLE IF NOT EXISTS prompts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  content TEXT NOT NULL, -- The actual prompt body
  category TEXT NOT NULL,
  author_id UUID REFERENCES auth.users(id)
);

-- Enable RLS (Row Level Security)
ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;

-- Policies
-- Anyone can view prompts
CREATE POLICY "Anyone can view prompts" ON prompts 
FOR SELECT USING (true);

-- Authenticated users can insert prompts
CREATE POLICY "Authenticated users can insert prompts" ON prompts 
FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Users can delete their own prompts
CREATE POLICY "Users can delete their own prompts" ON prompts 
FOR DELETE USING (auth.uid() = author_id);
