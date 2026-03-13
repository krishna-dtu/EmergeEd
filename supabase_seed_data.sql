-- EmergeEd LMS - Sample Data Seeding Script
-- Run this in Supabase SQL Editor after running the migration

-- ============================================================================
-- STEP 1: Create Test Users
-- ============================================================================

-- Insert test users into auth.users (Supabase Auth)
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'rajesh.kumar@emergeed.com', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
  ('00000000-0000-0000-0000-000000000002', 'anita.sharma@emergeed.com', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
  ('00000000-0000-0000-0000-000000000003', 'vikram.patel@emergeed.com', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
  ('00000000-0000-0000-0000-000000000004', 'meera.joshi@emergeed.com', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- STEP 2: Create User Profiles
-- ============================================================================

INSERT INTO users (id, email, full_name, avatar, role, status)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'rajesh.kumar@emergeed.com', 'Dr. Rajesh Kumar', 'RK', 'teacher', 'active'),
  ('00000000-0000-0000-0000-000000000002', 'anita.sharma@emergeed.com', 'Prof. Anita Sharma', 'AS', 'teacher', 'active'),
  ('00000000-0000-0000-0000-000000000003', 'vikram.patel@emergeed.com', 'Dr. Vikram Patel', 'VP', 'teacher', 'active'),
  ('00000000-0000-0000-0000-000000000004', 'meera.joshi@emergeed.com', 'Dr. Meera Joshi', 'MJ', 'teacher', 'active')
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- STEP 3: Create Teacher Profiles
-- ============================================================================

INSERT INTO teachers (id, subject, experience, bio, rating, total_students, total_courses)
VALUES 
  (
    '00000000-0000-0000-0000-000000000001',
    'Physics',
    '15 years',
    'PhD in Physics from IIT Delhi. Passionate about making physics intuitive and fun for students.',
    4.8,
    3200,
    3
  ),
  (
    '00000000-0000-0000-0000-000000000002',
    'Chemistry',
    '12 years',
    'MSc in Chemistry with extensive teaching experience in both organic and inorganic chemistry.',
    4.7,
    2100,
    2
  ),
  (
    '00000000-0000-0000-0000-000000000003',
    'Mathematics',
    '18 years',
    'Mathematics olympiad mentor and competitive exam specialist with proven track record.',
    4.9,
    4500,
    4
  ),
  (
    '00000000-0000-0000-0000-000000000004',
    'Biology',
    '10 years',
    'MBBS with a passion for teaching. Makes complex biological concepts simple and memorable.',
    4.6,
    1500,
    2
  )
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- STEP 4: Create Sample Courses
-- ============================================================================

INSERT INTO courses (
  title, 
  description, 
  teacher_id, 
  class_level, 
  subject, 
  price, 
  thumbnail, 
  duration, 
  total_lectures, 
  rating, 
  total_reviews, 
  total_enrolled, 
  is_published
)
VALUES 
  -- Physics Courses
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
  
  -- Chemistry Courses
  (
    'Chemistry Foundation – Class 11',
    'Build a strong chemistry foundation with organic, inorganic, and physical chemistry concepts explained from basics.',
    '00000000-0000-0000-0000-000000000002',
    'Class 11',
    'Chemistry',
    2499,
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=250&fit=crop',
    '32 hours',
    42,
    4.7,
    289,
    980,
    true
  ),
  
  -- Mathematics Courses
  (
    'Mathematics Advanced – Class 12',
    'Master calculus, algebra, vectors, and probability with a focus on competitive exam preparation.',
    '00000000-0000-0000-0000-000000000003',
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
  ),
  
  -- Biology Courses
  (
    'Biology Essentials – Class 10',
    'Comprehensive biology course covering life processes, genetics, ecology, and evolution for board exam preparation.',
    '00000000-0000-0000-0000-000000000004',
    'Class 10',
    'Biology',
    1999,
    'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=250&fit=crop',
    '26 hours',
    35,
    4.6,
    198,
    720,
    true
  ),
  
  -- English Course
  (
    'English Literature – Class 9',
    'Explore prose, poetry, and grammar with engaging lessons designed for strong language skills.',
    '00000000-0000-0000-0000-000000000001',
    'Class 9',
    'English',
    1499,
    'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop',
    '20 hours',
    28,
    4.5,
    156,
    540,
    true
  );

-- ============================================================================
-- STEP 5: Create Sample Lectures for Physics Mastery Course
-- ============================================================================

-- Get the course ID for Physics Mastery
DO $$
DECLARE
  physics_course_id UUID;
BEGIN
  SELECT id INTO physics_course_id 
  FROM courses 
  WHERE title = 'Physics Mastery – Class 12' 
  LIMIT 1;

  IF physics_course_id IS NOT NULL THEN
    INSERT INTO lectures (course_id, title, description, video_url, duration, order_index, is_published)
    VALUES 
      (physics_course_id, 'Lecture 1 – Introduction to Mechanics', 'Overview of mechanics and fundamental concepts', 'https://youtube.com/watch?v=example1', 45, 1, true),
      (physics_course_id, 'Lecture 2 – Newton''s Laws Deep Dive', 'Detailed exploration of Newton''s three laws of motion', 'https://youtube.com/watch?v=example2', 50, 2, true),
      (physics_course_id, 'Lecture 3 – Work, Energy & Power', 'Understanding work-energy theorem and power calculations', 'https://youtube.com/watch?v=example3', 48, 3, true),
      (physics_course_id, 'Lecture 4 – Rotational Motion', 'Concepts of angular velocity, torque, and moment of inertia', 'https://youtube.com/watch?v=example4', 52, 4, true),
      (physics_course_id, 'Lecture 5 – Gravitation', 'Universal law of gravitation and planetary motion', 'https://youtube.com/watch?v=example5', 46, 5, true),
      (physics_course_id, 'Lecture 6 – Properties of Matter', 'Elasticity, surface tension, and viscosity', 'https://youtube.com/watch?v=example6', 44, 6, true),
      (physics_course_id, 'Lecture 7 – Thermodynamics', 'Laws of thermodynamics and heat engines', 'https://youtube.com/watch?v=example7', 50, 7, true),
      (physics_course_id, 'Lecture 8 – Oscillations & Waves', 'Simple harmonic motion and wave properties', 'https://youtube.com/watch?v=example8', 48, 8, true);
  END IF;
END $$;

-- ============================================================================
-- STEP 6: Create Sample Announcements
-- ============================================================================

-- Get course IDs for announcements
DO $$
DECLARE
  physics_course_id UUID;
  math_course_id UUID;
  admin_user_id UUID;
BEGIN
  SELECT id INTO physics_course_id FROM courses WHERE title = 'Physics Mastery – Class 12' LIMIT 1;
  SELECT id INTO math_course_id FROM courses WHERE title = 'Mathematics Advanced – Class 12' LIMIT 1;
  SELECT id INTO admin_user_id FROM users WHERE role = 'teacher' LIMIT 1;

  IF physics_course_id IS NOT NULL AND admin_user_id IS NOT NULL THEN
    INSERT INTO announcements (title, message, course_id, created_by)
    VALUES 
      (
        'New Physics Batch Starting',
        'Class 12 Physics batch starts from January 15th. Early bird discount available!',
        physics_course_id,
        admin_user_id
      ),
      (
        'Assignment Deadline Extended',
        'The deadline for Chapter 5 assignment has been extended to March 20th.',
        math_course_id,
        admin_user_id
      ),
      (
        'Live Doubt Session',
        'Join the live doubt clearing session this Saturday at 4 PM.',
        NULL, -- Platform-wide announcement
        admin_user_id
      );
  END IF;
END $$;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Check created data
SELECT 'Users Created:' as info, COUNT(*) as count FROM users;
SELECT 'Teachers Created:' as info, COUNT(*) as count FROM teachers;
SELECT 'Courses Created:' as info, COUNT(*) as count FROM courses;
SELECT 'Lectures Created:' as info, COUNT(*) as count FROM lectures;
SELECT 'Announcements Created:' as info, COUNT(*) as count FROM announcements;

-- Show all courses with teacher names
SELECT 
  c.title as course_title,
  c.class_level,
  c.subject,
  c.price,
  c.total_enrolled,
  u.full_name as teacher_name
FROM courses c
JOIN teachers t ON c.teacher_id = t.id
JOIN users u ON t.id = u.id
ORDER BY c.class_level, c.subject;

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '✅ Sample data seeded successfully!';
  RAISE NOTICE '📚 Created 6 courses, 8 lectures, and 3 announcements';
  RAISE NOTICE '👨‍🏫 Created 4 teachers';
  RAISE NOTICE '🚀 Your EmergeEd LMS is ready to use!';
END $$;
