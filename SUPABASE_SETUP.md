# Supabase Setup Guide for EmergeEd LMS

This guide will help you set up Supabase for the EmergeEd LMS project.

## Prerequisites

- A Supabase account (sign up at https://supabase.com)
- Node.js and npm installed

## Step 1: Create a Supabase Project

1. Go to https://app.supabase.com
2. Click "New Project"
3. Fill in the project details:
   - Name: `emergeed-lms` (or your preferred name)
   - Database Password: Choose a strong password
   - Region: Select the closest region to your users
4. Click "Create new project"
5. Wait for the project to be provisioned (takes ~2 minutes)

## Step 2: Run the Database Migration

1. In your Supabase project dashboard, go to the **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy the entire contents of `supabase_migration.sql` from this project
4. Paste it into the SQL editor
5. Click "Run" to execute the migration
6. You should see a success message confirming all tables were created

## Step 3: Get Your API Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Find the following values:
   - **Project URL**: This is your `VITE_SUPABASE_URL`
   - **anon public key**: This is your `VITE_SUPABASE_ANON_KEY`

## Step 4: Configure Environment Variables

1. Open the `.env.local` file in the project root
2. Replace the placeholder values with your actual credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Save the file

## Step 5: Seed Sample Data (Optional)

To test the application with sample data, you can insert some test courses:

1. Go to the **SQL Editor** in Supabase
2. Run the following SQL to create a test teacher and courses:

```sql
-- Insert a test user (teacher)
INSERT INTO auth.users (id, email)
VALUES ('00000000-0000-0000-0000-000000000001', 'teacher@emergeed.com')
ON CONFLICT (id) DO NOTHING;

-- Insert user profile
INSERT INTO users (id, email, full_name, avatar, role, status)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'teacher@emergeed.com',
  'Dr. Rajesh Kumar',
  'RK',
  'teacher',
  'active'
)
ON CONFLICT (id) DO NOTHING;

-- Insert teacher profile
INSERT INTO teachers (id, subject, experience, bio, rating, total_students, total_courses)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Physics',
  '15 years',
  'PhD in Physics from IIT Delhi. Passionate about making physics intuitive and fun for students.',
  4.8,
  3200,
  3
)
ON CONFLICT (id) DO NOTHING;

-- Insert sample courses
INSERT INTO courses (title, description, teacher_id, class_level, subject, price, thumbnail, duration, total_lectures, rating, total_reviews, total_enrolled, is_published)
VALUES
(
  'Physics Mastery – Class 12',
  'Complete physics course covering Mechanics, Electrodynamics, Optics, and Modern Physics with detailed problem-solving sessions.',
  '00000000-0000-0000-0000-000000000001',
  'Class 12',
  'Physics',
  2999,
  'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=250&fit=crop',
  '36 hours',
  48,
  4.8,
  342,
  1240,
  true
),
(
  'Physics Fundamentals – Class 9',
  'Introduction to physics covering motion, force, gravity, and energy with practical demonstrations.',
  '00000000-0000-0000-0000-000000000001',
  'Class 9',
  'Physics',
  1799,
  'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop',
  '22 hours',
  30,
  4.7,
  210,
  890,
  true
),
(
  'Mathematics Advanced – Class 12',
  'Master calculus, algebra, vectors, and probability with a focus on competitive exam preparation.',
  '00000000-0000-0000-0000-000000000001',
  'Class 12',
  'Mathematics',
  3499,
  'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop',
  '44 hours',
  56,
  4.9,
  456,
  1560,
  true
);
```

## Step 6: Start the Development Server

1. Install dependencies (if not already done):
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:8080`

## Step 7: Verify the Integration

1. Navigate to the **Courses** page
2. You should see the courses loaded from Supabase
3. Click on a course to view its details
4. Check the browser console for any errors

## Troubleshooting

### "Missing Supabase environment variables" Error

- Make sure `.env.local` exists in the project root
- Verify that the environment variable names start with `VITE_`
- Restart the development server after changing environment variables

### No Courses Showing

- Check the browser console for errors
- Verify that courses are marked as `is_published = true` in the database
- Go to Supabase → Table Editor → courses to verify data exists

### CORS Errors

- Make sure you're using the correct Supabase URL
- Check that the anon key is correct
- Verify your Supabase project is active

## Next Steps

Now that Supabase is connected, you can:

1. Set up Row Level Security (RLS) policies for data protection
2. Implement user authentication with Supabase Auth
3. Add more features like enrollments, assignments, and payments
4. Deploy your application to production

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [React Query Documentation](https://tanstack.com/query/latest)
