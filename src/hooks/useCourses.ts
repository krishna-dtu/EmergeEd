import { useQuery } from '@tanstack/react-query';
import { getCourses, getCourseById, getFilteredCourses } from '@/services/courseService';

/**
 * Hook to fetch all courses
 */
export function useCourses() {
  return useQuery({
    queryKey: ['courses'],
    queryFn: getCourses,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to fetch a single course by ID
 */
export function useCourse(courseId: string | undefined) {
  return useQuery({
    queryKey: ['course', courseId],
    queryFn: () => (courseId ? getCourseById(courseId) : null),
    enabled: !!courseId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to fetch filtered courses
 */
export function useFilteredCourses(classLevel?: string, subject?: string) {
  return useQuery({
    queryKey: ['courses', 'filtered', classLevel, subject],
    queryFn: () => getFilteredCourses(classLevel, subject),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}


/**
 * Hook for course mutations (create, update, delete)
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCourse, updateCourse, deleteCourse } from '@/services/courseService';

export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCourse,
    onSuccess: () => {
      // Invalidate and refetch courses
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
}

export function useUpdateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ courseId, courseData }: { courseId: string; courseData: any }) =>
      updateCourse(courseId, courseData),
    onSuccess: () => {
      // Invalidate and refetch courses
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
}

export function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCourse,
    onSuccess: () => {
      // Invalidate and refetch courses
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
}
