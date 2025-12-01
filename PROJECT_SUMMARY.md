# Next Workout App - Project Summary

## Overview
A React Native mobile app for booking gym sessions on a pay-per-use hourly basis in India.

## Tech Stack
- **Frontend:** React Native + Expo SDK 54
- **Language:** TypeScript
- **Routing:** Expo Router (file-based)
- **Styling:** NativeWind (Tailwind CSS)
- **State:** Zustand + TanStack Query
- **Backend:** Supabase (PostgreSQL) - currently in demo mode
- **Payments:** Razorpay (to be integrated)

## Project Structure
```
next-workout-app/
├── app/                    # Expo Router screens
│   ├── (auth)/             # Login, OTP screens
│   ├── (tabs)/             # Home, Bookings, Profile tabs
│   ├── gym/[id].tsx        # Gym details
│   └── booking/            # Booking flow screens
├── components/
│   ├── ui/                 # Button, Input, Card, OTPInput
│   └── gym/                # GymCard component
├── lib/
│   ├── supabase.ts         # Supabase client (demo mode enabled)
│   ├── database.types.ts   # TypeScript types for DB
│   └── api/gyms.ts         # API functions + mock data
├── stores/                 # Zustand stores (auth, cart, location)
├── constants/              # Theme colors, config
└── .env.example            # Environment template
```

## Screens Implemented
1. **Login** - Phone number input (+91)
2. **OTP** - 6-digit verification
3. **Home** - Gym discovery with search, location
4. **Gym Details** - Equipment, amenities, testimonials, ratings
5. **Select Type** - Self Training vs Personal Training
6. **Self Training** - Date/time slot picker
7. **Personal Training** - Trainer selection + scheduling
8. **Trainer Profile** - Bio, qualifications, experience
9. **Cart** - Slot summary, bill details, payment
10. **Confirmation** - Booking success
11. **Bookings Tab** - Upcoming/past bookings
12. **Profile Tab** - User info, edit, logout

## Demo Mode
App currently runs in demo mode (no Supabase credentials needed):
- Enter any 10-digit phone number
- Enter any 6-digit OTP
- Mock gym data is provided in `lib/api/gyms.ts`

## Database Schema (for Supabase)
```sql
-- Users table
users (id, phone, name, email, gender, dob, avatar_url, created_at, updated_at)

-- Gyms table
gyms (id, name, address, lat, lng, rating, rating_count, amenities[], hourly_rate, images[], description, created_at)

-- Equipment table
equipments (id, gym_id, name, type: cardio|strength, created_at)

-- Trainers table
trainers (id, gym_id, name, bio, qualifications[], specializations[], hourly_rate, experience_years, avatar_url, phone, email, created_at)

-- Slots table
slots (id, gym_id, date, time, type: self|personal, trainer_id, capacity, booked_count, price, created_at)

-- Bookings table
bookings (id, user_id, slot_id, gym_id, trainer_id, status, amount, payment_id, created_at, updated_at)

-- Favorites table
favorites (id, user_id, gym_id, created_at)

-- Testimonials table
testimonials (id, gym_id, user_id, text, rating, created_at)
```

## To Run the App
```bash
cd /Users/adyakshsharma/Documents/projects/next-workout-app
npx expo start --clear
```

## Backend Setup (Next Steps)
1. Create Supabase project at https://supabase.com
2. Create `.env` file from `.env.example`
3. Add Supabase URL and anon key to `.env`
4. Create database tables using schema above
5. Enable Phone Auth in Supabase Auth settings
6. Configure SMS provider (Twilio/MSG91) for OTP

## Payment Integration (Next Steps)
1. Create Razorpay account
2. Add Razorpay key to `.env`
3. Install `react-native-razorpay`
4. Implement payment flow in cart screen

## Key Files to Review
- `lib/supabase.ts` - Toggle demo mode here
- `lib/api/gyms.ts` - Mock data and API functions
- `lib/database.types.ts` - Full TypeScript schema
- `stores/` - State management
- `.env.example` - Required environment variables

## Color Theme
```javascript
colors: {
  primary: '#F59E0B',      // Orange/Amber
  primaryLight: '#FEF3C7',
  text: '#1F2937',
  textSecondary: '#6B7280',
  background: '#FFFFFF',
  border: '#E5E7EB',
  success: '#10B981',
  error: '#EF4444',
}
```

## PRD & Full Plan
See: `/Users/adyakshsharma/.claude/plans/serene-watching-galaxy.md`
