import { supabase } from '@/lib/supabaseClient';

/**
 * Fetch all payments with student and course information
 */
export async function getPayments() {
  const { data, error } = await supabase
    .from('payments')
    .select(`
      *,
      student:students!payments_student_id_fkey (
        users!students_id_fkey (
          full_name
        )
      ),
      course:courses!payments_course_id_fkey (
        title
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching payments:', error);
    throw new Error(`Failed to fetch payments: ${error.message}`);
  }

  // Transform the data
  const transformedData = data?.map((payment: any) => ({
    ...payment,
    student_name: payment.student?.users?.full_name || 'Unknown',
    course_title: payment.course?.title || 'Unknown Course',
  })) || [];

  return transformedData;
}
