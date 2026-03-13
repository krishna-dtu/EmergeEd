import { supabase } from '@/lib/supabaseClient';

/**
 * Fetch all assignments with course information
 */
export async function getAssignments() {
  const { data, error } = await supabase
    .from('assignments')
    .select(`
      *,
      course:courses!assignments_course_id_fkey (
        id,
        title
      )
    `)
    .order('due_date', { ascending: false });

  if (error) {
    console.error('Error fetching assignments:', error);
    throw new Error(`Failed to fetch assignments: ${error.message}`);
  }

  // Transform the data
  const transformedData = data?.map((assignment: any) => ({
    ...assignment,
    course_title: assignment.course?.title || 'Unknown Course',
  })) || [];

  return transformedData;
}

/**
 * Create a new assignment
 */
export async function createAssignment(assignmentData: {
  course_id: string;
  lecture_id?: string;
  title: string;
  description?: string;
  max_marks: number;
  due_date: string;
  created_by: string;
}) {
  const { data, error } = await supabase
    .from('assignments')
    .insert([assignmentData])
    .select()
    .single();

  if (error) {
    console.error('Error creating assignment:', error);
    throw new Error(`Failed to create assignment: ${error.message}`);
  }

  return data;
}

/**
 * Delete an assignment
 */
export async function deleteAssignment(assignmentId: string) {
  const { error } = await supabase
    .from('assignments')
    .delete()
    .eq('id', assignmentId);

  if (error) {
    console.error('Error deleting assignment:', error);
    throw new Error(`Failed to delete assignment: ${error.message}`);
  }

  return true;
}
