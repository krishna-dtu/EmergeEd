// Database types matching Supabase schema

export type UserRole = 'student' | 'teacher' | 'admin';
export type UserStatus = 'active' | 'inactive';
export type EnrollmentType = 'online' | 'offline';
export type EnrollmentStatus = 'active' | 'completed' | 'dropped';
export type SubmissionStatus = 'pending' | 'submitted' | 'graded';
export type PaymentStatus = 'pending' | 'completed' | 'failed';

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar: string | null;
  role: UserRole;
  status: UserStatus;
  created_at: string;
  updated_at: string;
}

export interface Teacher {
  id: string;
  subject: string;
  experience: string | null;
  bio: string | null;
  rating: number;
  total_students: number;
  total_courses: number;
  created_at: string;
}

export interface Student {
  id: string;
  class_level: string | null;
  phone: string | null;
  parent_email: string | null;
  joined_date: string;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string | null;
  teacher_id: string;
  class_level: string;
  subject: string;
  price: number;
  thumbnail: string | null;
  duration: string | null;
  total_lectures: number;
  rating: number;
  total_reviews: number;
  total_enrolled: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Lecture {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  video_url: string | null;
  duration: number | null;
  order_index: number;
  resources: any | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  enrollment_date: string;
  enrollment_type: EnrollmentType;
  progress_percentage: number;
  status: EnrollmentStatus;
  completed_at: string | null;
  created_at: string;
}

export interface Assignment {
  id: string;
  course_id: string;
  lecture_id: string | null;
  title: string;
  description: string | null;
  max_marks: number;
  due_date: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface AssignmentSubmission {
  id: string;
  assignment_id: string;
  student_id: string;
  submission_url: string | null;
  submission_text: string | null;
  status: SubmissionStatus;
  score: number | null;
  feedback: string | null;
  submitted_at: string | null;
  graded_at: string | null;
  graded_by: string | null;
  created_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  course_id: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  enrollment_id: string;
  student_id: string;
  course_id: string;
  amount: number;
  status: PaymentStatus;
  payment_method: string | null;
  transaction_id: string | null;
  payment_date: string | null;
  created_at: string;
}

// Extended types with joined data
export interface CourseWithTeacher extends Course {
  teacher?: {
    id: string;
    full_name: string;
    avatar: string | null;
    subject: string;
  };
}
