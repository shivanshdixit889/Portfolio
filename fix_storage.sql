-- FIX STORAGE AND SCREENSHOTS SQL SCRIPT
-- This script ensures your database is ready for Supabase Storage Buckets.

-- 1. Create the 'portfolio-images' bucket record (if it doesn't exist)
-- Note: You still need to go to the Storage tab in Supabase and make sure 'portfolio-images' is PUBLIC.
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-images', 'portfolio-images', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Update 'projects' table to focus on file names/paths rather than full URLs
-- We will rename the columns to be more clear.
ALTER TABLE projects RENAME COLUMN image TO image_path;
ALTER TABLE projects RENAME COLUMN screens TO screen_paths;

-- 3. Add a comment to help you remember
COMMENT ON COLUMN projects.image_path IS 'Just the filename (e.g., project1.png) from the portfolio-images bucket';
COMMENT ON COLUMN projects.screen_paths IS 'An array of filenames (e.g., {"app1.png", "app2.png"}) from the portfolio-images bucket';

-- 4. Update seed data with just filenames (Examples)
UPDATE projects SET image_path = 'web-home.png' WHERE type = 'web';
UPDATE projects SET screen_paths = ARRAY['app-screen-1.png', 'app-screen-2.png'] WHERE type = 'app';
