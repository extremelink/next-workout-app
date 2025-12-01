# Supabase CLI Commands Reference

## Project Details
- **Project Name:** next-workout
- **Project Ref:** ayovhjxzguojgewdaxjz
- **Region:** South Asia (Mumbai)
- **Database Host:** db.ayovhjxzguojgewdaxjz.supabase.co

## Connection String Format
```
postgresql://postgres:[PASSWORD]@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres
```

> **Note:** Replace `[PASSWORD]` with your database password. Never commit the actual password to version control.

## Prerequisites
```bash
# Install PostgreSQL (for psql client)
brew install postgresql@14

# Install Supabase CLI
brew install supabase/tap/supabase
```

## Useful Commands

### 1. Execute SQL File
```bash
/opt/homebrew/opt/postgresql@14/bin/psql "postgresql://postgres:[PASSWORD]@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres" -f your-file.sql
```

### 2. Run Single SQL Query
```bash
/opt/homebrew/opt/postgresql@14/bin/psql "postgresql://postgres:[PASSWORD]@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres" -c "SELECT * FROM gyms;"
```

### 3. Interactive SQL Shell
```bash
/opt/homebrew/opt/postgresql@14/bin/psql "postgresql://postgres:[PASSWORD]@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres"
```

### 4. List All Tables
```bash
/opt/homebrew/opt/postgresql@14/bin/psql "postgresql://postgres:[PASSWORD]@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres" -c "\dt public.*"
```

### 5. Describe a Table
```bash
/opt/homebrew/opt/postgresql@14/bin/psql "postgresql://postgres:[PASSWORD]@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres" -c "\d+ public.gyms"
```

### 6. Export Data to CSV
```bash
/opt/homebrew/opt/postgresql@14/bin/psql "postgresql://postgres:[PASSWORD]@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres" -c "\copy (SELECT * FROM gyms) TO 'gyms.csv' CSV HEADER"
```

## Supabase CLI Commands

### Link Project (one-time setup)
```bash
export SUPABASE_ACCESS_TOKEN=your_access_token
supabase link --project-ref ayovhjxzguojgewdaxjz
```

### List Projects
```bash
export SUPABASE_ACCESS_TOKEN=your_access_token
supabase projects list
```

### Generate Types (for TypeScript)
```bash
export SUPABASE_ACCESS_TOKEN=your_access_token
supabase gen types typescript --project-id ayovhjxzguojgewdaxjz > lib/database.types.ts
```

### Dump Schema
```bash
export SUPABASE_ACCESS_TOKEN=your_access_token
supabase db dump --linked -f schema_backup.sql
```

## Common Issues & Solutions

### Issue: "Tenant or user not found"
**Cause:** Using pooler connection (port 6543) instead of direct connection
**Solution:** Use direct connection on port 5432:
```
db.ayovhjxzguojgewdaxjz.supabase.co:5432  ✓ (Direct - use this)
aws-0-ap-south-1.pooler.supabase.com:6543  ✗ (Pooler - avoid for CLI)
```

### Issue: "unknown flag: --project-ref"
**Cause:** Some commands require linking first
**Solution:** Run `supabase link` before other commands

### Issue: "Cannot use automatic login flow inside non-TTY"
**Cause:** Running in non-interactive environment
**Solution:** Use access token:
```bash
export SUPABASE_ACCESS_TOKEN=your_token
```

## Environment Variables
Create a `.env.local` file (don't commit this):
```bash
SUPABASE_DB_PASSWORD=your_password
SUPABASE_ACCESS_TOKEN=your_access_token
```

Then use:
```bash
source .env.local
/opt/homebrew/opt/postgresql@14/bin/psql "postgresql://postgres:${SUPABASE_DB_PASSWORD}@db.ayovhjxzguojgewdaxjz.supabase.co:5432/postgres"
```

## Tables in This Project
- `users` - User profiles (linked to auth.users)
- `gyms` - Gym listings
- `equipments` - Gym equipment
- `trainers` - Personal trainers
- `slots` - Booking time slots
- `bookings` - User bookings
- `favorites` - User's favorite gyms
- `testimonials` - Gym reviews
