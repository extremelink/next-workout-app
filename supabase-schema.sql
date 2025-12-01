-- Next Workout App - Supabase Database Schema
-- Run this in your Supabase SQL Editor (SQL Editor > New Query)

-- ============================================
-- 1. USERS TABLE (extends Supabase auth.users)
-- ============================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  phone TEXT UNIQUE NOT NULL,
  name TEXT,
  email TEXT,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  dob DATE,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Users can read and update their own data
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- ============================================
-- 2. GYMS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.gyms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  lat DECIMAL(10, 8) NOT NULL,
  lng DECIMAL(11, 8) NOT NULL,
  rating DECIMAL(2, 1) DEFAULT 0,
  rating_count INTEGER DEFAULT 0,
  amenities TEXT[] DEFAULT '{}',
  hourly_rate INTEGER NOT NULL DEFAULT 199,
  images TEXT[] DEFAULT '{}',
  description TEXT,
  opening_time TIME DEFAULT '06:00',
  closing_time TIME DEFAULT '22:00',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (public read)
ALTER TABLE public.gyms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Gyms are viewable by everyone" ON public.gyms
  FOR SELECT USING (true);

-- ============================================
-- 3. EQUIPMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.equipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gym_id UUID REFERENCES public.gyms(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('cardio', 'strength')),
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (public read)
ALTER TABLE public.equipments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Equipment is viewable by everyone" ON public.equipments
  FOR SELECT USING (true);

-- ============================================
-- 4. TRAINERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.trainers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gym_id UUID REFERENCES public.gyms(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  bio TEXT,
  qualifications TEXT[] DEFAULT '{}',
  specializations TEXT[] DEFAULT '{}',
  hourly_rate INTEGER NOT NULL DEFAULT 499,
  experience_years INTEGER DEFAULT 0,
  avatar_url TEXT,
  phone TEXT,
  email TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (public read)
ALTER TABLE public.trainers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Trainers are viewable by everyone" ON public.trainers
  FOR SELECT USING (true);

-- ============================================
-- 5. SLOTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gym_id UUID REFERENCES public.gyms(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('self', 'personal')),
  trainer_id UUID REFERENCES public.trainers(id) ON DELETE SET NULL,
  capacity INTEGER DEFAULT 20,
  booked_count INTEGER DEFAULT 0,
  price INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.slots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Slots are viewable by everyone" ON public.slots
  FOR SELECT USING (true);

-- ============================================
-- 6. BOOKINGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  slot_id UUID REFERENCES public.slots(id) ON DELETE SET NULL,
  gym_id UUID REFERENCES public.gyms(id) ON DELETE SET NULL,
  trainer_id UUID REFERENCES public.trainers(id) ON DELETE SET NULL,
  booking_date DATE NOT NULL,
  booking_time TEXT NOT NULL,
  booking_type TEXT NOT NULL CHECK (booking_type IN ('self', 'personal')),
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  amount INTEGER NOT NULL,
  payment_id TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings" ON public.bookings
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings" ON public.bookings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings" ON public.bookings
  FOR UPDATE USING (auth.uid() = user_id);

-- ============================================
-- 7. FAVORITES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  gym_id UUID REFERENCES public.gyms(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, gym_id)
);

-- Enable RLS
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own favorites" ON public.favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add favorites" ON public.favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove favorites" ON public.favorites
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================
-- 8. TESTIMONIALS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gym_id UUID REFERENCES public.gyms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  user_name TEXT NOT NULL,
  text TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (public read)
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Testimonials are viewable by everyone" ON public.testimonials
  FOR SELECT USING (true);

CREATE POLICY "Users can add testimonials" ON public.testimonials
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================
-- 9. INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX IF NOT EXISTS idx_gyms_location ON public.gyms(lat, lng);
CREATE INDEX IF NOT EXISTS idx_equipments_gym ON public.equipments(gym_id);
CREATE INDEX IF NOT EXISTS idx_trainers_gym ON public.trainers(gym_id);
CREATE INDEX IF NOT EXISTS idx_slots_gym_date ON public.slots(gym_id, date);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON public.bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_favorites_user ON public.favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_testimonials_gym ON public.testimonials(gym_id);

-- ============================================
-- 10. FUNCTIONS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for users table
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for bookings table
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 11. SEED DATA (Sample Gyms in Bangalore)
-- ============================================

-- Insert sample gyms
INSERT INTO public.gyms (name, address, lat, lng, rating, rating_count, amenities, hourly_rate, images, description) VALUES
(
  'FitZone Premium',
  '123 MG Road, Indiranagar, Bangalore',
  12.9716,
  77.6412,
  4.5,
  128,
  ARRAY['AC', 'Parking', 'Locker', 'Shower', 'WiFi', 'Cafe'],
  199,
  ARRAY['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800'],
  'Premium fitness center with state-of-the-art equipment and expert trainers.'
),
(
  'Iron Paradise Gym',
  '456 Koramangala 5th Block, Bangalore',
  12.9352,
  77.6245,
  4.7,
  256,
  ARRAY['AC', 'Parking', 'Locker', 'Shower', 'Steam', 'Sauna'],
  249,
  ARRAY['https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800', 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800'],
  'Hardcore gym for serious fitness enthusiasts. Best strength training equipment in town.'
),
(
  'Yoga & Beyond',
  '789 HSR Layout Sector 2, Bangalore',
  12.9121,
  77.6446,
  4.8,
  89,
  ARRAY['AC', 'Parking', 'Locker', 'Shower', 'Meditation Room'],
  179,
  ARRAY['https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800', 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800'],
  'Holistic wellness center focusing on yoga, pilates, and mindfulness.'
),
(
  'CrossFit Arena',
  '321 Whitefield Main Road, Bangalore',
  12.9698,
  77.7500,
  4.6,
  167,
  ARRAY['AC', 'Parking', 'Locker', 'Shower', 'Outdoor Area'],
  299,
  ARRAY['https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800', 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800'],
  'High-intensity functional fitness training. CrossFit certified coaches.'
),
(
  'Gold Fitness Club',
  '555 Jayanagar 4th Block, Bangalore',
  12.9250,
  77.5938,
  4.4,
  203,
  ARRAY['AC', 'Parking', 'Locker', 'Shower', 'Pool', 'Spa'],
  229,
  ARRAY['https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800', 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800'],
  'Full-service fitness club with swimming pool and spa facilities.'
);

-- Get gym IDs for foreign keys
DO $$
DECLARE
  fitzone_id UUID;
  iron_id UUID;
  yoga_id UUID;
  crossfit_id UUID;
  gold_id UUID;
BEGIN
  SELECT id INTO fitzone_id FROM public.gyms WHERE name = 'FitZone Premium';
  SELECT id INTO iron_id FROM public.gyms WHERE name = 'Iron Paradise Gym';
  SELECT id INTO yoga_id FROM public.gyms WHERE name = 'Yoga & Beyond';
  SELECT id INTO crossfit_id FROM public.gyms WHERE name = 'CrossFit Arena';
  SELECT id INTO gold_id FROM public.gyms WHERE name = 'Gold Fitness Club';

  -- Insert equipment for FitZone Premium
  INSERT INTO public.equipments (gym_id, name, type, quantity) VALUES
  (fitzone_id, 'Treadmill', 'cardio', 10),
  (fitzone_id, 'Elliptical', 'cardio', 6),
  (fitzone_id, 'Stationary Bike', 'cardio', 8),
  (fitzone_id, 'Rowing Machine', 'cardio', 4),
  (fitzone_id, 'Bench Press', 'strength', 4),
  (fitzone_id, 'Squat Rack', 'strength', 3),
  (fitzone_id, 'Dumbbells (5-50kg)', 'strength', 1),
  (fitzone_id, 'Cable Machine', 'strength', 2),
  (fitzone_id, 'Leg Press', 'strength', 2),
  (fitzone_id, 'Smith Machine', 'strength', 2);

  -- Insert equipment for Iron Paradise
  INSERT INTO public.equipments (gym_id, name, type, quantity) VALUES
  (iron_id, 'Treadmill', 'cardio', 8),
  (iron_id, 'Assault Bike', 'cardio', 4),
  (iron_id, 'Stair Climber', 'cardio', 3),
  (iron_id, 'Olympic Barbell Set', 'strength', 6),
  (iron_id, 'Power Rack', 'strength', 4),
  (iron_id, 'Deadlift Platform', 'strength', 3),
  (iron_id, 'Dumbbells (2.5-60kg)', 'strength', 1),
  (iron_id, 'Kettlebells', 'strength', 1),
  (iron_id, 'Battle Ropes', 'strength', 2);

  -- Insert trainers
  INSERT INTO public.trainers (gym_id, name, bio, qualifications, specializations, hourly_rate, experience_years, avatar_url) VALUES
  (fitzone_id, 'Rahul Sharma', 'Certified personal trainer with 8 years of experience in strength training and body transformation.', ARRAY['ACE Certified', 'NSCA-CPT', 'Nutrition Specialist'], ARRAY['Weight Loss', 'Muscle Building', 'Strength Training'], 499, 8, 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400'),
  (fitzone_id, 'Priya Patel', 'Specialist in functional fitness and HIIT training. Former national level athlete.', ARRAY['ISSA Certified', 'CrossFit L2'], ARRAY['HIIT', 'Functional Fitness', 'Athletic Performance'], 549, 6, 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400'),
  (iron_id, 'Vikram Singh', 'Powerlifting coach and competitive bodybuilder. Expert in strength programming.', ARRAY['NSCA-CSCS', 'USA Powerlifting Coach'], ARRAY['Powerlifting', 'Bodybuilding', 'Strength'], 599, 10, 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400'),
  (iron_id, 'Ananya Reddy', 'Sports physiologist specializing in injury prevention and rehabilitation.', ARRAY['PhD Sports Science', 'ACSM Certified'], ARRAY['Injury Rehab', 'Corrective Exercise', 'Mobility'], 649, 7, 'https://images.unsplash.com/photo-1609899464926-209bc9c2cf24?w=400'),
  (yoga_id, 'Meera Krishnan', 'Yoga instructor with 15 years of practice. Trained in Mysore, India.', ARRAY['RYT-500', 'Yoga Alliance Certified'], ARRAY['Hatha Yoga', 'Vinyasa', 'Meditation'], 399, 15, 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400'),
  (crossfit_id, 'Arjun Nair', 'CrossFit coach and former army fitness instructor. Specialist in functional movements.', ARRAY['CrossFit L3', 'Olympic Lifting Coach'], ARRAY['CrossFit', 'Olympic Lifting', 'Conditioning'], 549, 9, 'https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=400');

  -- Insert testimonials
  INSERT INTO public.testimonials (gym_id, user_name, text, rating) VALUES
  (fitzone_id, 'Amit K.', 'Great equipment and friendly staff. The trainers really know their stuff!', 5),
  (fitzone_id, 'Sneha R.', 'Clean facility with all the equipment I need. Love the flexible hours.', 4),
  (iron_id, 'Ravi M.', 'Best gym for serious lifters. The powerlifting setup is unmatched.', 5),
  (iron_id, 'Deepa S.', 'Vikram helped me achieve my first 100kg squat. Incredible coaching!', 5),
  (yoga_id, 'Kavitha P.', 'Peaceful environment. Meera''s classes are transformative.', 5),
  (crossfit_id, 'Suresh B.', 'Intense workouts but great community. Lost 15kg in 3 months!', 5),
  (gold_id, 'Lakshmi N.', 'Love the pool and spa combo. Perfect for recovery days.', 4);

END $$;

-- Success message
SELECT 'Database schema created successfully!' as status;
