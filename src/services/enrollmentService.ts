import { supabase } from '@/lib/supabaseClient';

/**
 * Fetch all enrollments with student and course information
 */
export async function getEnrollments() {
  const { data, error } = await supabase
    .from('enrollments')
    .select(`
      *,
      student:students!enrollments_student_id_fkey (
        users!students_id_fkey (
          full_name
        )
      ),
      course:courses!enrollments_course_id_fkey (
        title
      )
    `)
    .order('enrollment_date', { ascending: false });

  if (error) {
    console.error('Error fetching enrollments:', error);
    throw new Error(`Failed to fetch enrollments: ${error.message}`);
  }

  // Transform the data
  const transformedData = data?.map((enrollment: any) => ({
    ...enrollment,
    student_name: enrollment.student?.users?.full_name || 'Unknown',
    course_title: enrollment.course?.title || 'Unknown Course',
  })) || [];

  return transformedData;
}

/**
 * Delete an enrollment
 */
export async function deleteEnrollment(enrollmentId: string) {
  const { error} = await supabase
    .from('enrollments')
    .delete()
    .eq('id', enrollmentId);

  if (error) {
    console.error('Error deleting enrollment:', error);
    throw new Error(`Failed to delete enrollment: ${error.message}`);
  }

  return true;
}

/**
 * Create a manual enrollment
 */
export async function createEnrollment(enrollmentData: {
  student_id: string;
  course_id: string;
  enrollment_type?: 'online' | 'offline';
}) {
  const { data, error } = await supabase
    .from('enrollments')
    .insert([{
      student_id: enrollmentData.student_id,
      course_id: enrollmentData.course_id,
      enrollment_type: enrollmentData.enrollment_type || 'online',
      status: 'active',
      progress_percentage: 0,
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating enrollment:', error);
    throw new Error(`Failed to create enrollment: ${error.message}`);
  }

  return data;
}
