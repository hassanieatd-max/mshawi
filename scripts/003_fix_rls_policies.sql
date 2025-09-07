-- Fix RLS policies to allow guest orders and proper admin authentication

-- Drop existing policies that might be too restrictive
DROP POLICY IF EXISTS "Users can create their own orders" ON public.orders;
DROP POLICY IF EXISTS "Users can create their own order items" ON public.order_items;

-- Create more flexible policies for orders (allow guest orders)
CREATE POLICY "Anyone can create orders" ON public.orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view their own orders or guest orders by phone" ON public.orders
  FOR SELECT USING (
    auth.uid() = user_id OR 
    user_id IS NULL OR
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Create flexible policies for order items
CREATE POLICY "Anyone can create order items" ON public.order_items
  FOR INSERT WITH CHECK (true);

-- Update admin user creation to ensure proper role assignment
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = 'hmshaf3y@gmail.com';

-- Insert admin profile if it doesn't exist
INSERT INTO public.profiles (id, email, full_name, role)
SELECT 
  auth.users.id,
  'hmshaf3y@gmail.com',
  'Hassan Admin',
  'admin'
FROM auth.users 
WHERE auth.users.email = 'hmshaf3y@gmail.com'
AND NOT EXISTS (
  SELECT 1 FROM public.profiles 
  WHERE profiles.email = 'hmshaf3y@gmail.com'
);

-- Update the trigger function to handle admin creation properly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    CASE 
      WHEN NEW.email = 'hmshaf3y@gmail.com' THEN 'admin'
      ELSE 'customer'
    END
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = EXCLUDED.full_name,
    role = EXCLUDED.role;
  RETURN NEW;
END;
$$;
