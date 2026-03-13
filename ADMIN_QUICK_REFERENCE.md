# Admin Panel - Quick Reference Guide

## 🚀 Quick Start

All admin pages now fetch data from Supabase. No mock data remains.

---

## 📋 Admin Pages Overview

| Page | Status | Create | Edit | Delete | View |
|------|--------|--------|------|--------|------|
| **Courses** | ✅ Full | ✅ Yes | ⏳ Soon | ✅ Yes | ✅ Yes |
| **Teachers** | ✅ Data | ⏳ Soon | ⏳ Soon | ⏳ Soon | ✅ Yes |
| **Students** | ✅ Data | - | - | ⏳ Soon | ✅ Yes |
| **Lectures** | ✅ Full | ✅ Yes | ⏳ Soon | ✅ Yes | ✅ Yes |
| **Assignments** | ✅ Data | ⏳ Soon | ⏳ Soon | ⏳ Soon | ✅ Yes |
| **Announcements** | ✅ Full | ✅ Yes | - | ⏳ Soon | ✅ Yes |
| **Enrollments** | ✅ Data | ⏳ Soon | - | ⏳ Soon | ✅ Yes |
| **Payments** | ✅ Data | - | - | - | ✅ Yes |

**Legend:**
- ✅ Full = Fully functional with all CRUD operations
- ✅ Data = Fetches real data from Supabase
- ✅ Yes = Feature implemented
- ⏳ Soon = Placeholder ready for implementation
- `-` = Not applicable

---

## 🎯 Fully Functional Features

### 1. Create Course
**Path:** `/admin/courses`
1. Click "Create Course"
2. Fill form (all fields)
3. Select teacher from dropdown
4. Click "Create Course"
5. ✅ Course added to database

### 2. Delete Course
**Path:** `/admin/courses`
1. Click trash icon
2. Confirm deletion
3. ✅ Course removed from database

### 3. Create Lecture
**Path:** `/admin/lectures`
1. Click "Upload Lecture"
2. Fill form (course, title, etc.)
3. Click "Create Lecture"
4. ✅ Lecture added to database

### 4. Delete Lecture
**Path:** `/admin/lectures`
1. Click trash icon
2. Confirm deletion
3. ✅ Lecture removed from database

### 5. Create Announcement
**Path:** `/admin/announcements`
1. Fill form (title, message)
2. Select target course (optional)
3. Click "Publish Announcement"
4. ✅ Announcement added to database

---

## 🗂️ Data Sources

### Courses
- **Table:** `courses`
- **Joins:** `teachers`, `users`
- **Fields:** title, description, price, class_level, subject, etc.

### Teachers
- **Table:** `teachers`
- **Joins:** `users`
- **Fields:** subject, experience, bio, rating, total_students

### Students
- **Table:** `students`
- **Joins:** `users`, `enrollments` (count)
- **Fields:** full_name, email, joined_date, status

### Lectures
- **Table:** `lectures`
- **Joins:** `courses`, `teachers`, `users`
- **Fields:** title, video_url, duration, order_index

### Assignments
- **Table:** `assignments`
- **Joins:** `courses`
- **Fields:** title, due_date, max_marks

### Announcements
- **Table:** `announcements`
- **Joins:** `courses` (optional)
- **Fields:** title, message, course_id

### Enrollments
- **Table:** `enrollments`
- **Joins:** `students`, `users`, `courses`
- **Fields:** enrollment_date, enrollment_type, status

### Payments
- **Table:** `payments`
- **Joins:** `students`, `users`, `courses`
- **Fields:** amount, status, payment_date

---

## 🔧 Service Functions

### Course Service
```typescript
import { getCourses, createCourse, deleteCourse } from '@/services/courseService';
```

### Teacher Service
```typescript
import { getTeachers } from '@/services/teacherService';
```

### Student Service
```typescript
import { getStudents } from '@/services/studentService';
```

### Lecture Service
```typescript
import { getLectures, createLecture, deleteLecture } from '@/services/lectureService';
```

### Assignment Service
```typescript
import { getAssignments } from '@/services/assignmentService';
```

### Announcement Service
```typescript
import { getAnnouncements, createAnnouncement } from '@/services/announcementService';
```

### Enrollment Service
```typescript
import { getEnrollments } from '@/services/enrollmentService';
```

### Payment Service
```typescript
import { getPayments } from '@/services/paymentService';
```

---

## 🎣 React Query Hooks

### Courses
```typescript
import { useCourses, useCreateCourse, useDeleteCourse } from '@/hooks/useCourses';

const { data, isLoading, error } = useCourses();
const createMutation = useCreateCourse();
const deleteMutation = useDeleteCourse();
```

### Teachers
```typescript
import { useTeachers } from '@/hooks/useTeachers';

const { data, isLoading, error } = useTeachers();
```

### Others
```typescript
import { useQuery } from '@tanstack/react-query';
import { getStudents } from '@/services/studentService';

const { data, isLoading, error } = useQuery({
  queryKey: ['students'],
  queryFn: getStudents,
});
```

---

## 🎨 UI Patterns

### Loading State
```tsx
{isLoading ? (
  <div className="flex items-center justify-center py-12">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
    <span className="ml-2 text-muted-foreground">Loading...</span>
  </div>
) : (
  // Content
)}
```

### Error State
```tsx
{error ? (
  <div className="py-12 text-center">
    <p className="text-destructive">Failed to load data</p>
  </div>
) : (
  // Content
)}
```

### Empty State
```tsx
{!data || data.length === 0 ? (
  <div className="py-12 text-center text-muted-foreground">
    No data found.
  </div>
) : (
  // Content
)}
```

### Toast Notifications
```typescript
import { toast } from "sonner";

toast.success("Operation successful!");
toast.error("Operation failed");
```

---

## 🔍 Troubleshooting

### No Data Showing
1. Check Supabase connection (`.env.local`)
2. Verify data exists in database
3. Check browser console for errors
4. Verify table has `is_published = true` (for courses)

### Create/Delete Not Working
1. Check browser console for errors
2. Verify Supabase permissions
3. Check foreign key constraints
4. Verify required fields are filled

### Loading Forever
1. Check network tab for failed requests
2. Verify Supabase URL and key
3. Check CORS settings
4. Restart development server

---

## 📞 Common Tasks

### Add New Admin Feature
1. Create service function in `src/services/`
2. Create React Query hook (if needed)
3. Update admin page component
4. Add loading/error/empty states
5. Add toast notifications
6. Test thoroughly

### Debug Data Issues
1. Open Supabase dashboard
2. Go to Table Editor
3. Verify data exists
4. Check relationships
5. Run SQL queries to test

### Update Form Validation
1. Find form in admin page
2. Update validation logic
3. Add error messages
4. Test edge cases

---

## 🎯 Next Steps

### Short-term
1. Implement Edit dialogs for courses and lectures
2. Add Create Assignment dialog
3. Add teacher management dialogs
4. Add student status update

### Medium-term
1. Implement authentication
2. Add RLS policies
3. Add role-based access
4. Add bulk operations

### Long-term
1. Add analytics dashboard
2. Add export functionality
3. Add audit logs
4. Add advanced filtering

---

## 📚 Documentation

- **Full Migration Guide:** `ADMIN_PANEL_MIGRATION_COMPLETE.md`
- **Course Management:** `ADMIN_COURSE_MANAGEMENT.md`
- **Supabase Setup:** `SUPABASE_SETUP.md`
- **Implementation Notes:** `IMPLEMENTATION_NOTES.md`

---

**Quick Help:**
- All admin pages: `/admin/*`
- Supabase dashboard: https://app.supabase.com
- React Query DevTools: Install for debugging
- Browser console: F12 for errors

---

**Last Updated:** 2026-03-13  
**Version:** 2.0.0
