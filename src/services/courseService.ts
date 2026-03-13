import { supabase } from '@/lib/supabaseClient';
import type { Course, CourseWithTeacher } from '@/types/database.types';

/**
 * Fetch all published courses with teacher information
 */
export async function getCourses(): Promise<CourseWithTeacher[]> {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      teacher:teachers!courses_teacher_id_fkey (
        id,
        subject
      ),
      teacher_user:teachers!courses_teacher_id_fkey (
        users!teachers_id_fkey (
          full_name,
          avatar
        )
      )
    `)
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching courses:', error);
    throw new Error(`Failed to fetch courses: ${error.message}`);
  }

  // Transform the data to match the expected format
  const transformedData = data?.map((course: any) => ({
    ...course,
    teacher: {
      id: course.teacher?.id,
      full_name: course.teacher_user?.users?.full_name || 'Unknown',
      avatar: course.teacher_user?.users?.avatar || null,
      subject: course.teacher?.subject || '',
    },
  })) || [];

  return transformedData;
}

/**
 * Fetch a single course by ID with teacher information
 */
export async function getCourseById(courseId: string): Promise<CourseWithTeacher | null> {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      teacher:teachers!courses_teacher_id_fkey (
        id,
        subject
      ),
      teacher_user:teachers!courses_teacher_id_fkey (
        users!teachers_id_fkey (
          full_name,
          avatar
        )
      )
    `)
    .eq('id', courseId)
    .eq('is_published', true)
    .single();

  if (error) {
    console.error('Error fetching course:', error);
    return null;
  }

  if (!data) return null;

  // Transform the data to match the expected format
  return {
    ...data,
    teacher: {
      id: data.teacher?.id,
      full_name: data.teacher_user?.users?.full_name || 'Unknown',
      avatar: data.teacher_user?.users?.avatar || null,
      subject: data.teacher?.subject || '',
    },
  };
}

/**
 * Fetch courses by teacher ID
 */
export async function getCoursesByTeacher(teacherId: string): Promise<CourseWithTeacher[]> {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      teacher:teachers!courses_teacher_id_fkey (
        id,
        subject
      ),
      teacher_user:teachers!courses_teacher_id_fkey (
        users!teachers_id_fkey (
          full_name,
          avatar
        )
      )
    `)
    .eq('teacher_id', teacherId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching teacher courses:', error);
    throw new Error(`Failed to fetch teacher courses: ${error.message}`);
  }

  // Transform the data to match the expected format
  const transformedData = data?.map((course: any) => ({
    ...course,
    teacher: {
      id: course.teacher?.id,
      full_name: course.teacher_user?.users?.full_name || 'Unknown',
      avatar: course.teacher_user?.users?.avatar || null,
      subject: course.teacher?.subject || '',
    },
  })) || [];

  return transformedData;
}

/**
 * Fetch courses with filters
 */
export async function getFilteredCourses(
  classLevel?: string,
  subject?: string
): Promise<CourseWithTeacher[]> {
  let query = supabase
    .from('courses')
    .select(`
      *,
      teacher:teachers!courses_teacher_id_fkey (
        id,
        subject
      ),
      teacher_user:teachers!courses_teacher_id_fkey (
        users!teachers_id_fkey (
          full_name,
          avatar
        )
      )
    `)
    .eq('is_published', true);

  if (classLevel && classLevel !== 'All') {
    query = query.eq('class_level', classLevel);
  }

  if (subject && subject !== 'All') {
    query = query.eq('subject', subject);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching filtered courses:', error);
    throw new Error(`Failed to fetch filtered courses: ${error.message}`);
  }

  // Transform the data to match the expected format
  const transformedData = data?.map((course: any) => ({
    ...course,
    teacher: {
      id: course.teacher?.id,
      full_name: course.teacher_user?.users?.full_name || 'Unknown',
      avatar: course.teacher_user?.users?.avatar || null,
      subject: course.teacher?.subject || '',
    },
  })) || [];

  return transformedData;
}


/**
 * Create a new course
 */
export async function createCourse(courseData: {
  title: string;
  description: string;
  teacher_id: string;
  class_level: string;
  subject: string;
  price: number;
  thumbnail?: string;
  duration?: string;
  is_published?: boolean;
}) {
  const { data, error } = await supabase
    .from('courses')
    .insert([courseData])
    .select()
    .single();

  if (error) {
    console.error('Error creating course:', error);
    throw new Error(`Failed to create course: ${error.message}`);
  }

  return data;
}

/**
 * Update an existing course
 */
export async function updateCourse(
  courseId: string,
  courseData: Partial<{
    title: string;
    description: string;
    teacher_id: string;
    class_level: string;
    subject: string;
    price: number;
    thumbnail: string;
    duration: string;
    is_published: boolean;
  }>
) {
  const { data, error } = await supabase
    .from('courses')
    .update(courseData)
    .eq('id', courseId)
    .select()
    .single();

  if (error) {
    console.error('Error updating course:', error);
    throw new Error(`Failed to update course: ${error.message}`);
  }

  return data;
}

/**
 * Delete a course
 */
export async function deleteCourse(courseId: string) {
  const { error } = await supabase
    .from('courses')
    .delete()
    .eq('id', courseId);

  if (error) {
    console.error('Error deleting course:', error);
    throw new Error(`Failed to delete course: ${error.message}`);
  }

  return true;
}
