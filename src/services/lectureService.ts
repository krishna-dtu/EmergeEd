import { supabase } from '@/lib/supabaseClient';

/**
 * Fetch all lectures with course information
 */
export async function getLectures() {
  const { data, error } = await supabase
    .from('lectures')
    .select(`
      *,
      course:courses!lectures_course_id_fkey (
        id,
        title,
        teacher_id,
        teachers!courses_teacher_id_fkey (
          users!teachers_id_fkey (
            full_name
          )
        )
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching lectures:', error);
    throw new Error(`Failed to fetch lectures: ${error.message}`);
  }

  // Transform the data
  const transformedData = data?.map((lecture: any) => ({
    ...lecture,
    course_title: lecture.course?.title || 'Unknown Course',
    instructor_name: lecture.course?.teachers?.users?.full_name || 'Unknown',
  })) || [];

  return transformedData;
}

/**
 * Create a new lecture
 */
export async function createLecture(lectureData: {
  course_id: string;
  title: string;
  description?: string;
  video_url?: string;
  duration?: number;
  order_index: number;
  is_published?: boolean;
}) {
  const { data, error } = await supabase
    .from('lectures')
    .insert([lectureData])
    .select()
    .single();

  if (error) {
    console.error('Error creating lecture:', error);
    throw new Error(`Failed to create lecture: ${error.message}`);
  }

  return data;
}

/**
 * Delete a lecture
 */
export async function deleteLecture(lectureId: string) {
  const { error } = await supabase
    .from('lectures')
    .delete()
    .eq('id', lectureId);

  if (error) {
    console.error('Error deleting lecture:', error);
    throw new Error(`Failed to delete lecture: ${error.message}`);
  }

  return true;
}
