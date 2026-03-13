import { supabase } from '@/lib/supabaseClient';

/**
 * Fetch all announcements with course information
 */
export async function getAnnouncements() {
  const { data, error } = await supabase
    .from('announcements')
    .select(`
      *,
      course:courses (
        id,
        title
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching announcements:', error);
    throw new Error(`Failed to fetch announcements: ${error.message}`);
  }

  return data || [];
}

/**
 * Create a new announcement
 */
export async function createAnnouncement(announcementData: {
  title: string;
  message: string;
  course_id?: string;
  created_by: string;
}) {
  const { data, error } = await supabase
    .from('announcements')
    .insert([announcementData])
    .select()
    .single();

  if (error) {
    console.error('Error creating announcement:', error);
    throw new Error(`Failed to create announcement: ${error.message}`);
  }

  return data;
}

/**
 * Delete an announcement
 */
export async function deleteAnnouncement(announcementId: string) {
  const { error } = await supabase
    .from('announcements')
    .delete()
    .eq('id', announcementId);

  if (error) {
    console.error('Error deleting announcement:', error);
    throw new Error(`Failed to delete announcement: ${error.message}`);
  }

  return true;
}
