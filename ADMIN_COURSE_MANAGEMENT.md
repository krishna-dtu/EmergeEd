# Admin Course Management - Implementation Guide

## Overview

The Admin Course Management page has been fully integrated with Supabase, replacing all mock data with real database queries. Admins can now create, view, and delete courses directly from the UI.

## Features Implemented

### ✅ View All Courses
- Fetches courses from Supabase in real-time
- Displays course thumbnail, title, instructor, class level, price, and enrollment count
- Shows loading state while fetching data
- Displays error messages if fetch fails
- Shows empty state when no courses exist

### ✅ Create New Course
- Functional "Create Course" dialog with form validation
- Required fields:
  - Course Title
  - Instructor (dropdown populated from teachers table)
  - Class Level (Class 9-12)
  - Subject (Physics, Chemistry, Mathematics, Biology, English, Computer Science)
  - Price (in rupees)
- Optional fields:
  - Description
  - Duration (e.g., "36 hours")
  - Thumbnail URL
  - Publish status (checkbox)
- Real-time teacher list fetched from database
- Form validation before submission
- Success/error toast notifications
- Automatic course list refresh after creation

### ✅ Delete Course
- Delete button for each course
- Confirmation dialog before deletion
- Prevents accidental deletions
- Success/error toast notifications
- Automatic course list refresh after deletion

## Technical Implementation

### Files Created/Modified

1. **src/services/teacherService.ts** (NEW)
   - `getTeachers()` - Fetch all teachers with user info
   - `getTeacherById()` - Fetch single teacher

2. **src/services/courseService.ts** (UPDATED)
   - Added `createCourse()` - Create new course
   - Added `updateCourse()` - Update existing course
   - Added `deleteCourse()` - Delete course

3. **src/hooks/useTeachers.ts** (NEW)
   - `useTeachers()` - React Query hook for teachers
   - `useTeacher()` - React Query hook for single teacher

4. **src/hooks/useCourses.ts** (UPDATED)
   - Added `useCreateCourse()` - Mutation hook for creating courses
   - Added `useUpdateCourse()` - Mutation hook for updating courses
   - Added `useDeleteCourse()` - Mutation hook for deleting courses

5. **src/pages/admin/AdminCourses.tsx** (COMPLETELY REWRITTEN)
   - Removed all mock data imports
   - Added Supabase integration
   - Added Create Course dialog
   - Added Delete functionality
   - Added loading and error states

### Database Tables Used

1. **courses** - Main course data
2. **teachers** - Teacher information
3. **users** - User profiles (joined with teachers)

### React Query Integration

- Automatic cache invalidation after mutations
- Optimistic UI updates
- Background refetching
- Error handling with retry logic

## Usage Guide

### Creating a Course

1. Click the "Create Course" button
2. Fill in the required fields:
   - **Course Title**: Full course name (e.g., "Physics Mastery – Class 12")
   - **Instructor**: Select from dropdown (populated from database)
   - **Class Level**: Select Class 9, 10, 11, or 12
   - **Subject**: Select subject category
   - **Price**: Enter price in rupees (numbers only)
3. Optionally fill in:
   - **Duration**: Course duration (e.g., "36 hours")
   - **Description**: Detailed course description
   - **Thumbnail URL**: Image URL for course thumbnail
   - **Publish Status**: Check to publish immediately
4. Click "Create Course"
5. Course will be added to the database and appear in the list

### Deleting a Course

1. Find the course in the table
2. Click the trash icon in the Actions column
3. Confirm deletion in the popup dialog
4. Course will be removed from database and list

### Editing a Course (Coming Soon)

The Edit button is currently a placeholder. To implement:
1. Create an Edit Course dialog similar to Create
2. Pre-populate form with existing course data
3. Use `useUpdateCourse()` hook for saving changes

## Form Validation

### Required Fields
- Course Title (text, min 3 characters)
- Instructor (must select from dropdown)
- Class Level (must select from dropdown)
- Subject (must select from dropdown)
- Price (number, must be >= 0)

### Optional Fields
- Description (text, any length)
- Duration (text, free format)
- Thumbnail URL (must be valid URL if provided)
- Publish Status (boolean, defaults to true)

## Error Handling

### Network Errors
- Displays error message in toast notification
- Shows error state in table if initial fetch fails
- Logs detailed error to console for debugging

### Validation Errors
- Shows toast notification for missing required fields
- Prevents form submission until valid

### Database Errors
- Catches Supabase errors
- Displays user-friendly error messages
- Logs technical details to console

## Toast Notifications

Uses `sonner` library for notifications:
- ✅ Success: "Course created successfully!"
- ✅ Success: "Course deleted successfully!"
- ❌ Error: "Failed to create course"
- ❌ Error: "Failed to delete course"
- ⚠️ Warning: "Please fill in all required fields"

## Loading States

### Initial Load
- Shows spinner with "Loading courses..." message
- Prevents interaction until data loads

### Creating Course
- Submit button shows spinner and "Creating..." text
- Disables form submission during creation

### Deleting Course
- Delete button shows spinner icon
- Disables delete button during deletion

## Empty States

### No Courses
- Shows message: "No courses found. Create your first course to get started."
- Encourages admin to create first course

### No Teachers
- Shows message in teacher dropdown: "No teachers available"
- Prevents course creation without teachers

## Security Considerations

### Current Implementation
- Uses Supabase anon key (public access)
- No Row Level Security (RLS) policies yet
- No authentication required

### Recommended Next Steps
1. Implement admin authentication
2. Add RLS policies to restrict course creation/deletion to admins only
3. Add role-based access control
4. Validate user permissions before mutations

## Performance Optimizations

### Caching
- React Query caches course list for 5 minutes
- Reduces unnecessary database queries
- Automatic background refetching

### Optimistic Updates
- UI updates immediately after mutations
- Rolls back on error
- Provides instant feedback

### Lazy Loading
- Teacher dropdown loads only when dialog opens
- Reduces initial page load time

## Future Enhancements

### Short-term
- [ ] Implement Edit Course functionality
- [ ] Add bulk delete option
- [ ] Add course search/filter
- [ ] Add pagination for large course lists
- [ ] Add course status toggle (publish/unpublish)

### Medium-term
- [ ] Add image upload for thumbnails
- [ ] Add rich text editor for descriptions
- [ ] Add course preview before publishing
- [ ] Add duplicate course feature
- [ ] Add course analytics

### Long-term
- [ ] Add course templates
- [ ] Add bulk import from CSV
- [ ] Add course versioning
- [ ] Add course scheduling
- [ ] Add automated course recommendations

## Testing Checklist

### Manual Testing
- [x] Create course with all required fields
- [x] Create course with optional fields
- [x] Validate required field errors
- [x] Delete course with confirmation
- [x] Cancel course creation
- [x] View loading states
- [x] View error states
- [x] View empty states
- [x] Check toast notifications
- [x] Verify database updates

### Automated Testing (Recommended)
- [ ] Unit tests for service functions
- [ ] Integration tests for hooks
- [ ] E2E tests for create/delete flows
- [ ] Form validation tests
- [ ] Error scenario tests

## Troubleshooting

### "No teachers available" in dropdown
**Cause**: No teachers in database  
**Solution**: Run `supabase_seed_data.sql` to add sample teachers

### "Failed to create course" error
**Cause**: Missing required fields or database error  
**Solution**: Check browser console for detailed error, verify all required fields are filled

### Courses not appearing after creation
**Cause**: Course created with `is_published = false`  
**Solution**: Check the "Publish course immediately" checkbox when creating

### Delete button not working
**Cause**: Foreign key constraints or permissions  
**Solution**: Check if course has related data (enrollments, lectures), verify database permissions

## API Reference

### Create Course
```typescript
createCourse({
  title: string;
  description: string;
  teacher_id: string;
  class_level: string;
  subject: string;
  price: number;
  thumbnail?: string;
  duration?: string;
  is_published?: boolean;
})
```

### Delete Course
```typescript
deleteCourse(courseId: string)
```

### Update Course (Coming Soon)
```typescript
updateCourse(courseId: string, courseData: Partial<Course>)
```

## Database Schema Reference

### courses table
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  teacher_id UUID NOT NULL REFERENCES teachers(id),
  class_level TEXT NOT NULL,
  subject TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  thumbnail TEXT,
  duration TEXT,
  total_lectures INTEGER DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 0.0,
  total_reviews INTEGER DEFAULT 0,
  total_enrolled INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Support

For issues or questions:
1. Check browser console for errors
2. Verify Supabase connection
3. Check database for data
4. Review this documentation
5. Contact development team

---

**Status**: ✅ Fully Functional  
**Last Updated**: 2026-03-13  
**Version**: 1.0.0
