# Quick Start Guide - Supabase Integration

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase

1. Create a Supabase project at https://app.supabase.com
2. Run the migration SQL from `supabase_migration.sql` in the SQL Editor
3. Get your credentials from Settings → API

### 3. Configure Environment

Create `.env.local` in the project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Seed Sample Data (Optional)

Run this SQL in Supabase SQL Editor to add test courses:

```sql
-- Create test teacher
INSERT INTO auth.users (id, email) VALUES 
('00000000-0000-0000-0000-000000000001', 'teacher@emergeed.com')
ON CONFLICT DO NOTHING;

INSERT INTO users (id, email, full_name, avatar, role) VALUES 
('00000000-0000-0000-0000-000000000001', 'teacher@emergeed.com', 'Dr. Rajesh Kumar', 'RK', 'teacher')
ON CONFLICT DO NOTHING;

INSERT INTO teachers (id, subject, experience, bio, rating) VALUES 
('00000000-0000-0000-0000-000000000001', 'Physics', '15 years', 'PhD in Physics from IIT Delhi', 4.8)
ON CONFLICT DO NOTHING;

-- Create test courses
INSERT INTO courses (title, description, teacher_id, class_level, subject, price, duration, total_lectures, rating, total_reviews, total_enrolled, is_published) VALUES
('Physics Mastery – Class 12', 'Complete physics course', '00000000-0000-0000-0000-000000000001', 'Class 12', 'Physics', 2999, '36 hours', 48, 4.8, 342, 1240, true),
('Mathematics Advanced – Class 12', 'Master calculus and algebra', '00000000-0000-0000-0000-000000000001', 'Class 12', 'Mathematics', 3499, '44 hours', 56, 4.9, 456, 1560, true);
```

### 5. Start Development Server

```bash
npm run dev
```

Visit http://localhost:8080 and navigate to the Courses page!

## 📁 Project Structure

```
src/
├── lib/
│   └── supabaseClient.ts      # Supabase client instance
├── types/
│   └── database.types.ts      # TypeScript types for DB
├── services/
│   └── courseService.ts       # Database query functions
├── hooks/
│   └── useCourses.ts          # React Query hooks
└── pages/
    ├── Courses.tsx            # ✅ Using Supabase
    ├── CourseDetail.tsx       # ✅ Using Supabase
    └── Home.tsx               # ✅ Using Supabase (partial)
```

## 🔧 How to Use Supabase in Your Components

### Fetch All Courses
```typescript
import { useCourses } from '@/hooks/useCourses';

function MyComponent() {
  const { data: courses, isLoading, error } = useCourses();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{courses?.map(c => <div key={c.id}>{c.title}</div>)}</div>;
}
```

### Fetch Single Course
```typescript
import { useCourse } from '@/hooks/useCourses';

function CourseDetail({ id }: { id: string }) {
  const { data: course, isLoading } = useCourse(id);
  
  if (isLoading) return <div>Loading...</div>;
  if (!course) return <div>Not found</div>;
  
  return <div>{course.title}</div>;
}
```

### Fetch Filtered Courses
```typescript
import { useFilteredCourses } from '@/hooks/useCourses';

function FilteredCourses() {
  const { data: courses } = useFilteredCourses('Class 12', 'Physics');
  
  return <div>{courses?.map(c => <div key={c.id}>{c.title}</div>)}</div>;
}
```

## 🎯 What's Working

✅ Course catalog page with filtering  
✅ Course detail page  
✅ Home page course preview  
✅ Loading states  
✅ Error handling  
✅ Type-safe queries  

## 📝 What's Next

To complete the migration, you'll need to:

1. Create services for other entities (teachers, students, assignments, etc.)
2. Create corresponding React Query hooks
3. Update remaining pages to use Supabase
4. Implement authentication
5. Add Row Level Security policies

## 🐛 Troubleshooting

**Problem**: "Missing Supabase environment variables"  
**Solution**: Make sure `.env.local` exists and has the correct variable names with `VITE_` prefix

**Problem**: No courses showing  
**Solution**: Check that courses have `is_published = true` in the database

**Problem**: CORS errors  
**Solution**: Verify your Supabase URL and anon key are correct

## 📚 Resources

- [Full Setup Guide](./SUPABASE_SETUP.md)
- [Implementation Notes](./IMPLEMENTATION_NOTES.md)
- [Supabase Docs](https://supabase.com/docs)
- [React Query Docs](https://tanstack.com/query/latest)

## 💡 Tips

- React Query caches data for 5 minutes by default
- Use the React Query DevTools to debug queries
- Check the browser console for detailed error messages
- Use Supabase Table Editor to verify your data
