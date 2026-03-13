-- SUPABASE SETUP SCRIPT FOR SHIVANSH DIXIT'S PORTFOLIO
-- Execute this in the SQL Editor of your Supabase Dashboard

-- 1. Create 'hero' table
CREATE TABLE hero (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  headline TEXT NOT NULL,
  subheadline_highlight TEXT NOT NULL,
  bio TEXT NOT NULL
);

-- 2. Create 'about_me' table
CREATE TABLE about_me (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  headline TEXT NOT NULL,
  bio TEXT NOT NULL,
  education TEXT NOT NULL,
  focus TEXT NOT NULL
);

-- 3. Create 'projects' table
CREATE TABLE projects (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT CHECK (type IN ('web', 'app')),
  tags TEXT[] DEFAULT '{}',
  link TEXT,
  github TEXT NOT NULL,
  image TEXT, -- for web projects
  screens TEXT[] DEFAULT '{}' -- for app projects
);

-- 4. Create 'skills' table
CREATE TABLE skills (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  category TEXT NOT NULL,
  items TEXT[] DEFAULT '{}'
);

-- Enable Row Level Security (RLS) but allow public read-only access
ALTER TABLE hero ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_me ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON hero FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON about_me FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON skills FOR SELECT USING (true);

-- SEED DATA: Insert initial content for Shivansh
INSERT INTO hero (headline, subheadline_highlight, bio) VALUES (
  'Securing and',
  'Building',
  'I am Shivansh Dixit — an 11-year-old tech prodigy from Sitapur, UP. Currently a student in Class 4 at Sumitra Modern School, I specialize in Ethical Hacking, Web Development, and Mobile Architectures.'
);

INSERT INTO about_me (headline, bio, education, focus) VALUES (
  'I’m Shivansh. I’m 11, and I love to build.',
  'While most kids are playing video games, I am learning how they are built and how to keep them secure. Currently studying in Class 4 at Sumitra Modern School, Sitapur, I have dedicated myself to mastering the art of coding and ethical hacking.',
  'Class 4, Sumitra Modern School, Sitapur, UP, India.',
  'Advanced React, Next.js, and Network Security.'
);

INSERT INTO projects (title, description, type, tags, github, link) VALUES (
  'Full-Stack Portfolio Engine',
  'A high-performance portfolio with dynamic data fetching using Supabase.',
  'web',
  ARRAY['Next.js', 'Supabase', 'Tailwind'],
  'https://github.com/shivanshdixit889',
  'https://your-portfolio-demo.com'
);

INSERT INTO projects (title, description, type, tags, github, screens) VALUES (
  'Modern Commerce App',
  'A React Native mobile application with real-time sync and authentication.',
  'app',
  ARRAY['React Native', 'Supabase', 'Redux'],
  'https://github.com/shivanshdixit889',
  ARRAY['screen1.png', 'screen2.png']
);

INSERT INTO skills (category, items) VALUES 
('Web Development', ARRAY['Next.js 15+', 'React 19', 'TypeScript', 'Tailwind CSS']),
('Mobile Architect', ARRAY['React Native', 'Expo', 'Mobile Security']),
('Backend & Cloud', ARRAY['Node.js', 'Supabase', 'Firebase', 'PostgreSQL']);

-- 5. Create 'contacts' table for the Connect page
CREATE TABLE contacts (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
-- Allow anyone to insert (send a message) but no one to read publicly
CREATE POLICY "Allow public insert" ON contacts FOR INSERT WITH CHECK (true);
