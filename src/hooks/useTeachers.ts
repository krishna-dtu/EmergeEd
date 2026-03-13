import { useQuery } from '@tanstack/react-query';
import { getTeachers, getTeacherById } from '@/services/teacherService';

/**
 * Hook to fetch all teachers
 */
export function useTeachers() {
  return useQuery({
    queryKey: ['teachers'],
    queryFn: getTeachers,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to fetch a single teacher by ID
 */
export function useTeacher(teacherId: string | undefined) {
  return useQuery({
    queryKey: ['teacher', teacherId],
    queryFn: () => (teacherId ? getTeacherById(teacherId) : null),
    enabled: !!teacherId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
