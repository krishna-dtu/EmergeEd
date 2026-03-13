import { supabase } from '@/lib/supabaseClient';
import type { Teacher } from '@/types/database.types';

/**
 * Fetch all teachers with their user information
 */
export async function getTeachers() {
  const { data, error } = await supabase
    .from('teachers')
    .select(`
      *,
      users!teachers_id_fkey (
        id,
        full_name,
        email,
        avatar
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching teachers:', error);
    throw new Error(`Failed to fetch teachers: ${error.message}`);
  }

  // Transform the data to include user information
  const transformedData = data?.map((teacher: any) => ({
    ...teacher,
    full_name: teacher.users?.full_name || 'Unknown',
    email: teacher.users?.email || '',
    avatar: teacher.users?.avatar || null,
  })) || [];

  return transformedData;
}

/**
 * Fetch a single teacher by ID
 */
export async function getTeacherById(teacherId: string) {
  const { data, error } = await supabase
    .from('teachers')
    .select(`
      *,
      users!teachers_id_fkey (
        id,
        full_name,
        email,
        avatar
      )
    `)
    .eq('id', teacherId)
    .single();

  if (error) {
    console.error('Error fetching teacher:', error);
    return null;
  }

  if (!data) return null;

  return {
    ...data,
    full_name: data.users?.full_name || 'Unknown',
    email: data.users?.email || '',
    avatar: data.users?.avatar || null,
  };
}

/**
 * Create a new teacher (requires creating user first in auth)
 * Note: This is a simplified version. In production, you'd need proper auth flow.
 */
export async function createTeacher(teacherData: {
  full_name: string;
  email: string;
  subject: string;
  experience?: string;
  bio?: string;
}) {
  // First, create the user in the users table
  // Note: In production, this should be done through Supabase Auth
  const userId = crypto.randomUUID();
  
  const { error: userError } = await supabase
    .from('users')
    .insert([{
      id: userId,
      email: teacherData.email,
      full_name: teacherData.full_name,
      role: 'teacher',
      status: 'active',
    }]);

  if (userError) {
    console.error('Error creating user:', userError);
    throw new Error(`Failed to create user: ${userError.message}`);
  }

  // Then create the teacher profile
  const { data, error } = await supabase
    .from('teachers')
    .insert([{
      id: userId,
      subject: teacherData.subject,
      experience: teacherData.experience || null,
      bio: teacherData.bio || null,
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating teacher:', error);
    throw new Error(`Failed to create teacher: ${error.message}`);
  }

  return data;
}

/**
 * Update teacher information
 */
export async function updateTeacher(teacherId: string, updates: {
  subject?: string;
  experience?: string;
  bio?: string;
  full_name?: string;
}) {
  // Update teacher table
  const teacherUpdates: any = {};
  if (updates.subject) teacherUpdates.subject = updates.subject;
  if (updates.experience !== undefined) teacherUpdates.experience = updates.experience;
  if (updates.bio !== undefined) teacherUpdates.bio = updates.bio;

  if (Object.keys(teacherUpdates).length > 0) {
    const { error: teacherError } = await supabase
      .from('teachers')
      .update(teacherUpdates)
      .eq('id', teacherId);

    if (teacherError) {
      console.error('Error updating teacher:', teacherError);
      throw new Error(`Failed to update teacher: ${teacherError.message}`);
    }
  }

  // Update user table if full_name is provided
  if (updates.full_name) {
    const { error: userError } = await supabase
      .from('users')
      .update({ full_name: updates.full_name })
      .eq('id', teacherId);

    if (userError) {
      console.error('Error updating user:', userError);
      throw new Error(`Failed to update user: ${userError.message}`);
    }
  }

  return true;
}

/**
 * Delete a teacher
 */
export async function deleteTeacher(teacherId: string) {
  // Deleting the user will cascade delete the teacher due to foreign key
  const { error } = await supabase
    .from('users')
    .delete()
    .eq('id', teacherId);

  if (error) {
    console.error('Error deleting teacher:', error);
    throw new Error(`Failed to delete teacher: ${error.message}`);
  }

  return true;
}
