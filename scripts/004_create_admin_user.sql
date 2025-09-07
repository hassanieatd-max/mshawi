-- Create admin user and profile
-- First, we need to create the admin user in Supabase Auth manually
-- This script will create the profile for the admin user

-- Insert admin profile (the user_id should match the Supabase Auth user ID)
-- You need to create the user hmshaf3y@gmail.com with password hassan@01122093323 in Supabase Auth first
-- Then get the user ID and update this script

-- For now, we'll create a placeholder that will be updated when the user signs up
INSERT INTO profiles (id, email, full_name, phone, role, created_at, updated_at)
VALUES (
  gen_random_uuid(), -- This will be replaced with actual user ID
  'hmshaf3y@gmail.com',
  'Hassan Admin',
  '01122093323',
  'admin',
  now(),
  now()
) ON CONFLICT (email) DO UPDATE SET
  role = 'admin',
  updated_at = now();

-- Create a function to automatically create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, created_at, updated_at)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    CASE 
      WHEN new.email = 'hmshaf3y@gmail.com' THEN 'admin'
      ELSE 'customer'
    END,
    now(),
    now()
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to automatically create profile for new users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
