import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase environment variables are missing. Please check your .env.local file.");
}

// Fallback to empty strings only if they exist to avoid the 'Invalid URL' error during build/dev
export const supabase = createClient(
  supabaseUrl || "https://placeholder-url.supabase.co", 
  supabaseAnonKey || "placeholder-key"
);

/**
 * Helper to get a public URL for an image in the 'portfolio-images' bucket.
 * This means you only have to store the filename (e.g., "my-app.png") in your database!
 */
export function getPublicUrl(path: string | null) {
  if (!path || !supabaseUrl) return "";
  
  // If it's already a full URL, return it
  if (path.startsWith("http")) return path;

  // Otherwise, construct the Public URL from the portfolio-images bucket
  return `${supabaseUrl}/storage/v1/object/public/portfolio-images/${path}`;
}
