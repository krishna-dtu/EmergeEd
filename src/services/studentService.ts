import { supabase } from '@/lib/supabaseClient';

/**
 * Fetch all students with their user information and enrollment count
 */
export async function getStudents() {
  const { data, error } = await supabase
    .from('students')
    .select(`
      *,
      users!students_id_fkey (
        id,
        full_name,
        email,
        avatar,
        status
      ),
      enrollments (count)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching students:', error);
    throw new Error(`Failed to fetch students: ${error.message}`);
  }

  // Transform the data
  const transformedData = data?.map((student: any) => ({
    ...student,
    full_name: student.users?.full_name || 'Unknown',
    email: student.users?.email || '',
    avatar: student.users?.avatar || null,
    status: student.users?.status || 'active',
    enrollment_count: student.enrollments?.[0]?.count || 0,
  })) || [];

  return transformedData;
}

/**
 * Update student status
 */
export async function updateStudentStatus(studentId: string, status: 'active' | 'inactive') {
  const { error } = await supabase
    .from('users')
    .update({ status })
    .eq('id', studentId);

  if (error) {
    console.error('Error updating student status:', error);
    throw new Error(`Failed to update student status: ${error.message}`);
  }

  return true;
}
