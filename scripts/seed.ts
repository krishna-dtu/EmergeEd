/* eslint-env node */

import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

type Role = "admin" | "teacher" | "student";
type UserStatus = "active" | "inactive";
type EnrollmentType = "online" | "offline";
type EnrollmentStatus = "active" | "completed" | "dropped";
type PaymentStatus = "pending" | "completed" | "failed";
type SubmissionStatus = "pending" | "submitted" | "graded";

type SeedUser = {
  email: string;
  full_name: string;
  avatar: string;
  role: Role;
  status: UserStatus;
};

type SeedTeacher = {
  email: string;
  subject: string;
  experience: string;
  bio: string;
  rating: number;
};

type SeedStudent = {
  email: string;
  class_level: string;
  phone: string;
  parent_email: string;
  joined_date: string;
};

type SeedCourse = {
  id: string;
  title: string;
  description: string;
  teacherEmail: string;
  class_level: string;
  subject: string;
  price: number;
  thumbnail: string;
  duration: string;
  total_lectures: number;
  rating: number;
  total_reviews: number;
  is_published: boolean;
};

type SeedLecture = {
  id: string;
  course_id: string;
  title: string;
  description: string;
  video_url: string;
  duration: number;
  order_index: number;
  is_published: boolean;
};

type SeedEnrollment = {
  id: string;
  studentEmail: string;
  course_id: string;
  enrollment_date: string;
  enrollment_type: EnrollmentType;
  progress_percentage: number;
  status: EnrollmentStatus;
  completed_at: string | null;
};

type SeedAssignment = {
  id: string;
  course_id: string;
  lecture_id: string | null;
  title: string;
  description: string;
  max_marks: number;
  due_date: string;
  createdByEmail: string;
};

type SeedSubmission = {
  id: string;
  assignment_id: string;
  studentEmail: string;
  submission_text: string;
  status: SubmissionStatus;
  score: number | null;
  feedback: string | null;
  submitted_at: string | null;
  graded_at: string | null;
  gradedByEmail: string | null;
};

type SeedAnnouncement = {
  id: string;
  title: string;
  message: string;
  course_id: string | null;
  createdByEmail: string;
};

type SeedPayment = {
  id: string;
  enrollment_id: string;
  studentEmail: string;
  course_id: string;
  amount: number;
  status: PaymentStatus;
  payment_method: string | null;
  transaction_id: string | null;
  payment_date: string | null;
};

function parseEnvFile(filePath: string): Record<string, string> {
  if (!existsSync(filePath)) {
    return {};
  }

  const raw = readFileSync(filePath, "utf-8");
  const out: Record<string, string> = {};

  for (const line of raw.split(/\r?\n/)) {
    const clean = line.trim();
    if (!clean || clean.startsWith("#")) {
      continue;
    }

    const firstEq = clean.indexOf("=");
    if (firstEq === -1) {
      continue;
    }

    const key = clean.slice(0, firstEq).trim();
    const value = clean.slice(firstEq + 1).trim().replace(/^['"]|['"]$/g, "");
    out[key] = value;
  }

  return out;
}

function toIso(value: string): string {
  return new Date(value).toISOString();
}

async function main() {
  const cwd = process.cwd();
  const localEnv = parseEnvFile(resolve(cwd, ".env.local"));
  const baseEnv = parseEnvFile(resolve(cwd, ".env"));
  const env = { ...baseEnv, ...localEnv, ...process.env };

  const supabaseUrl = env.VITE_SUPABASE_URL;
  const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing environment variables. Required: VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or VITE_SUPABASE_SERVICE_ROLE_KEY)."
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const defaultPassword = env.SEED_USER_PASSWORD || "EmergeEd@123";

  const users: SeedUser[] = [
    { email: "admin@emergeed.in", full_name: "Aditi Kapoor", avatar: "AK", role: "admin", status: "active" },

    { email: "rajesh.kumar@emergeed.in", full_name: "Dr. Rajesh Kumar", avatar: "RK", role: "teacher", status: "active" },
    { email: "anita.sharma@emergeed.in", full_name: "Prof. Anita Sharma", avatar: "AS", role: "teacher", status: "active" },
    { email: "vikram.patel@emergeed.in", full_name: "Dr. Vikram Patel", avatar: "VP", role: "teacher", status: "active" },
    { email: "meera.joshi@emergeed.in", full_name: "Dr. Meera Joshi", avatar: "MJ", role: "teacher", status: "active" },
    { email: "priya.nair@emergeed.in", full_name: "Ms. Priya Nair", avatar: "PN", role: "teacher", status: "active" },
    { email: "rohan.malhotra@emergeed.in", full_name: "CA Rohan Malhotra", avatar: "RM", role: "teacher", status: "active" },
    { email: "kavya.iyer@emergeed.in", full_name: "Ms. Kavya Iyer", avatar: "KI", role: "teacher", status: "active" },

    { email: "aarav.chaturvedi@gmail.com", full_name: "Aarav Chaturvedi", avatar: "AC", role: "student", status: "active" },
    { email: "ishita.banerjee@gmail.com", full_name: "Ishita Banerjee", avatar: "IB", role: "student", status: "active" },
    { email: "rishabh.yadav@gmail.com", full_name: "Rishabh Yadav", avatar: "RY", role: "student", status: "active" },
    { email: "sana.fatima@gmail.com", full_name: "Sana Fatima", avatar: "SF", role: "student", status: "active" },
    { email: "ananya.naidu@gmail.com", full_name: "Ananya Naidu", avatar: "AN", role: "student", status: "active" },
    { email: "manav.singh@gmail.com", full_name: "Manav Singh", avatar: "MS", role: "student", status: "active" },
    { email: "zoya.khan@gmail.com", full_name: "Zoya Khan", avatar: "ZK", role: "student", status: "active" },
    { email: "ravi.verma@gmail.com", full_name: "Ravi Verma", avatar: "RV", role: "student", status: "inactive" },
    { email: "arjun.mehta@gmail.com", full_name: "Arjun Mehta", avatar: "AM", role: "student", status: "active" },
    { email: "priya.desai@gmail.com", full_name: "Priya Desai", avatar: "PD", role: "student", status: "active" },
    { email: "rohan.gupta@gmail.com", full_name: "Rohan Gupta", avatar: "RG", role: "student", status: "active" },
    { email: "neha.sharma@gmail.com", full_name: "Neha Sharma", avatar: "NS", role: "student", status: "active" },
    { email: "karan.joshi@gmail.com", full_name: "Karan Joshi", avatar: "KJ", role: "student", status: "active" },
    { email: "divya.pillai@gmail.com", full_name: "Divya Pillai", avatar: "DP", role: "student", status: "active" },
    { email: "aditya.nair@gmail.com", full_name: "Aditya Nair", avatar: "AN2", role: "student", status: "active" },
    { email: "shreya.agarwal@gmail.com", full_name: "Shreya Agarwal", avatar: "SA", role: "student", status: "active" },
    { email: "vivek.tiwari@gmail.com", full_name: "Vivek Tiwari", avatar: "VT", role: "student", status: "active" },
    { email: "tanvi.reddy@gmail.com", full_name: "Tanvi Reddy", avatar: "TR", role: "student", status: "active" },
    { email: "harsh.patil@gmail.com", full_name: "Harsh Patil", avatar: "HP", role: "student", status: "active" },
    { email: "simran.kaur@gmail.com", full_name: "Simran Kaur", avatar: "SK", role: "student", status: "active" },
    { email: "nikhil.shetty@gmail.com", full_name: "Nikhil Shetty", avatar: "NS2", role: "student", status: "active" },
    { email: "pooja.menon@gmail.com", full_name: "Pooja Menon", avatar: "PM", role: "student", status: "active" },
    { email: "rahul.chopra@gmail.com", full_name: "Rahul Chopra", avatar: "RC", role: "student", status: "active" },
    { email: "anjali.rao@gmail.com", full_name: "Anjali Rao", avatar: "AR", role: "student", status: "active" },
    { email: "siddharth.sen@gmail.com", full_name: "Siddharth Sen", avatar: "SS", role: "student", status: "active" },
    { email: "kavya.bhat@gmail.com", full_name: "Kavya Bhat", avatar: "KB", role: "student", status: "active" },
    { email: "aman.tripathi@gmail.com", full_name: "Aman Tripathi", avatar: "AT", role: "student", status: "active" },
    { email: "nisha.pandey@gmail.com", full_name: "Nisha Pandey", avatar: "NP", role: "student", status: "active" },
    { email: "varun.malhotra@gmail.com", full_name: "Varun Malhotra", avatar: "VM", role: "student", status: "active" },
    { email: "swati.kulkarni@gmail.com", full_name: "Swati Kulkarni", avatar: "SK2", role: "student", status: "active" },
    { email: "deepak.mishra@gmail.com", full_name: "Deepak Mishra", avatar: "DM", role: "student", status: "active" },
    { email: "ritika.saxena@gmail.com", full_name: "Ritika Saxena", avatar: "RS", role: "student", status: "active" },
    { email: "yash.dubey@gmail.com", full_name: "Yash Dubey", avatar: "YD", role: "student", status: "active" },
    { email: "puja.fernandes@gmail.com", full_name: "Puja Fernandes", avatar: "PF", role: "student", status: "active" },
    { email: "mihir.jain@gmail.com", full_name: "Mihir Jain", avatar: "MJ2", role: "student", status: "active" },
    { email: "sunita.ghosh@gmail.com", full_name: "Sunita Ghosh", avatar: "SG", role: "student", status: "active" },
    { email: "tarun.bose@gmail.com", full_name: "Tarun Bose", avatar: "TB", role: "student", status: "active" },
    { email: "lakshmi.iyer@gmail.com", full_name: "Lakshmi Iyer", avatar: "LI", role: "student", status: "active" },
    { email: "dhruv.arora@gmail.com", full_name: "Dhruv Arora", avatar: "DA", role: "student", status: "active" },
    { email: "meghna.dutta@gmail.com", full_name: "Meghna Dutta", avatar: "MD", role: "student", status: "active" },
    { email: "kunal.thakur@gmail.com", full_name: "Kunal Thakur", avatar: "KT", role: "student", status: "active" },
    { email: "roshni.batra@gmail.com", full_name: "Roshni Batra", avatar: "RB", role: "student", status: "active" },
  ];

  const teachers: SeedTeacher[] = [
    {
      email: "rajesh.kumar@emergeed.in",
      subject: "Physics",
      experience: "16 years",
      bio: "PhD, IIT Delhi. Ex-Allen faculty known for first-principles teaching and high-impact revision strategy.",
      rating: 4.9,
    },
    {
      email: "anita.sharma@emergeed.in",
      subject: "Chemistry",
      experience: "13 years",
      bio: "Organic chemistry specialist focused on NEET and CBSE pattern mastery with NCERT-driven content.",
      rating: 4.8,
    },
    {
      email: "vikram.patel@emergeed.in",
      subject: "Mathematics",
      experience: "19 years",
      bio: "Olympiad mentor with a track record of top ranks in JEE Main and board mathematics.",
      rating: 4.9,
    },
    {
      email: "meera.joshi@emergeed.in",
      subject: "Biology",
      experience: "11 years",
      bio: "MBBS educator simplifying NEET biology through visual memory techniques and rapid test discussions.",
      rating: 4.8,
    },
    {
      email: "priya.nair@emergeed.in",
      subject: "English",
      experience: "9 years",
      bio: "Cambridge-certified trainer helping CBSE learners improve writing structure and spoken fluency.",
      rating: 4.7,
    },
    {
      email: "rohan.malhotra@emergeed.in",
      subject: "Commerce",
      experience: "8 years",
      bio: "Chartered Accountant with practical teaching methods for accountancy and business studies.",
      rating: 4.8,
    },
    {
      email: "kavya.iyer@emergeed.in",
      subject: "Computer Science",
      experience: "7 years",
      bio: "Software engineer turned educator, focused on board-practical readiness with Python and SQL.",
      rating: 4.9,
    },
  ];

  const students: SeedStudent[] = [
    { email: "aarav.chaturvedi@gmail.com", class_level: "Class 12", phone: "+91 98765 12031", parent_email: "s.chaturvedi@gmail.com", joined_date: "2025-07-20" },
    { email: "ishita.banerjee@gmail.com", class_level: "Class 12", phone: "+91 98220 55312", parent_email: "deb.banerjee@gmail.com", joined_date: "2025-08-02" },
    { email: "rishabh.yadav@gmail.com", class_level: "Class 11", phone: "+91 99341 45008", parent_email: "vp.yadav@gmail.com", joined_date: "2025-08-10" },
    { email: "sana.fatima@gmail.com", class_level: "Class 10", phone: "+91 90042 78110", parent_email: "faiza.fatima@gmail.com", joined_date: "2025-09-01" },
    { email: "ananya.naidu@gmail.com", class_level: "Class 11", phone: "+91 99491 22763", parent_email: "naidu.sr@gmail.com", joined_date: "2025-08-19" },
    { email: "manav.singh@gmail.com", class_level: "Class 9", phone: "+91 98731 99072", parent_email: "sunita.singh@gmail.com", joined_date: "2025-09-14" },
    { email: "zoya.khan@gmail.com", class_level: "Class 12", phone: "+91 98910 31984", parent_email: "n.khan@gmail.com", joined_date: "2025-07-28" },
    { email: "ravi.verma@gmail.com", class_level: "Class 10", phone: "+91 98293 45012", parent_email: "pk.verma@gmail.com", joined_date: "2025-10-03" },
    { email: "arjun.mehta@gmail.com", class_level: "Class 12", phone: "+91 91234 56789", parent_email: "r.mehta@gmail.com", joined_date: "2025-10-05" },
    { email: "priya.desai@gmail.com", class_level: "Class 11", phone: "+91 92345 67890", parent_email: "h.desai@gmail.com", joined_date: "2025-10-08" },
    { email: "rohan.gupta@gmail.com", class_level: "Class 12", phone: "+91 93456 78901", parent_email: "m.gupta@gmail.com", joined_date: "2025-10-11" },
    { email: "neha.sharma@gmail.com", class_level: "Class 10", phone: "+91 94567 89012", parent_email: "v.sharma@gmail.com", joined_date: "2025-10-15" },
    { email: "karan.joshi@gmail.com", class_level: "Class 11", phone: "+91 95678 90123", parent_email: "a.joshi@gmail.com", joined_date: "2025-10-18" },
    { email: "divya.pillai@gmail.com", class_level: "Class 9", phone: "+91 96789 01234", parent_email: "s.pillai@gmail.com", joined_date: "2025-10-22" },
    { email: "aditya.nair@gmail.com", class_level: "Class 12", phone: "+91 97890 12345", parent_email: "k.nair@gmail.com", joined_date: "2025-11-02" },
    { email: "shreya.agarwal@gmail.com", class_level: "Class 11", phone: "+91 98901 23456", parent_email: "p.agarwal@gmail.com", joined_date: "2025-11-05" },
    { email: "vivek.tiwari@gmail.com", class_level: "Class 12", phone: "+91 99012 34567", parent_email: "r.tiwari@gmail.com", joined_date: "2025-11-08" },
    { email: "tanvi.reddy@gmail.com", class_level: "Class 10", phone: "+91 90123 45678", parent_email: "n.reddy@gmail.com", joined_date: "2025-11-12" },
    { email: "harsh.patil@gmail.com", class_level: "Class 11", phone: "+91 91234 55678", parent_email: "m.patil@gmail.com", joined_date: "2025-11-15" },
    { email: "simran.kaur@gmail.com", class_level: "Class 12", phone: "+91 92345 66789", parent_email: "g.kaur@gmail.com", joined_date: "2025-11-19" },
    { email: "nikhil.shetty@gmail.com", class_level: "Class 11", phone: "+91 93456 77890", parent_email: "u.shetty@gmail.com", joined_date: "2025-11-22" },
    { email: "pooja.menon@gmail.com", class_level: "Class 10", phone: "+91 94567 88901", parent_email: "r.menon@gmail.com", joined_date: "2025-11-26" },
    { email: "rahul.chopra@gmail.com", class_level: "Class 12", phone: "+91 95678 99012", parent_email: "s.chopra@gmail.com", joined_date: "2025-12-02" },
    { email: "anjali.rao@gmail.com", class_level: "Class 11", phone: "+91 96789 00123", parent_email: "v.rao@gmail.com", joined_date: "2025-12-05" },
    { email: "siddharth.sen@gmail.com", class_level: "Class 12", phone: "+91 97890 11234", parent_email: "a.sen@gmail.com", joined_date: "2025-12-08" },
    { email: "kavya.bhat@gmail.com", class_level: "Class 10", phone: "+91 98901 22345", parent_email: "m.bhat@gmail.com", joined_date: "2025-12-12" },
    { email: "aman.tripathi@gmail.com", class_level: "Class 11", phone: "+91 99012 33456", parent_email: "d.tripathi@gmail.com", joined_date: "2025-12-15" },
    { email: "nisha.pandey@gmail.com", class_level: "Class 9", phone: "+91 90123 44567", parent_email: "c.pandey@gmail.com", joined_date: "2025-12-19" },
    { email: "varun.malhotra@gmail.com", class_level: "Class 12", phone: "+91 91234 44567", parent_email: "n.malhotra@gmail.com", joined_date: "2026-01-03" },
    { email: "swati.kulkarni@gmail.com", class_level: "Class 11", phone: "+91 92345 55678", parent_email: "p.kulkarni@gmail.com", joined_date: "2026-01-06" },
    { email: "deepak.mishra@gmail.com", class_level: "Class 12", phone: "+91 93456 66789", parent_email: "s.mishra@gmail.com", joined_date: "2026-01-09" },
    { email: "ritika.saxena@gmail.com", class_level: "Class 10", phone: "+91 94567 77890", parent_email: "a.saxena@gmail.com", joined_date: "2026-01-13" },
    { email: "yash.dubey@gmail.com", class_level: "Class 11", phone: "+91 95678 88901", parent_email: "r.dubey@gmail.com", joined_date: "2026-01-16" },
    { email: "puja.fernandes@gmail.com", class_level: "Class 12", phone: "+91 96789 99012", parent_email: "c.fernandes@gmail.com", joined_date: "2026-01-20" },
    { email: "mihir.jain@gmail.com", class_level: "Class 11", phone: "+91 97890 00123", parent_email: "r.jain@gmail.com", joined_date: "2026-02-02" },
    { email: "sunita.ghosh@gmail.com", class_level: "Class 10", phone: "+91 98901 11234", parent_email: "b.ghosh@gmail.com", joined_date: "2026-02-05" },
    { email: "tarun.bose@gmail.com", class_level: "Class 12", phone: "+91 99012 22345", parent_email: "d.bose@gmail.com", joined_date: "2026-02-08" },
    { email: "lakshmi.iyer@gmail.com", class_level: "Class 11", phone: "+91 90123 33456", parent_email: "v.iyer@gmail.com", joined_date: "2026-02-12" },
    { email: "dhruv.arora@gmail.com", class_level: "Class 12", phone: "+91 91234 33456", parent_email: "m.arora@gmail.com", joined_date: "2026-02-16" },
    { email: "meghna.dutta@gmail.com", class_level: "Class 10", phone: "+91 92345 44567", parent_email: "s.dutta@gmail.com", joined_date: "2026-02-19" },
    { email: "kunal.thakur@gmail.com", class_level: "Class 12", phone: "+91 93456 55678", parent_email: "r.thakur@gmail.com", joined_date: "2026-03-02" },
    { email: "roshni.batra@gmail.com", class_level: "Class 11", phone: "+91 94567 66789", parent_email: "a.batra@gmail.com", joined_date: "2026-03-05" },
  ];

  const courses: SeedCourse[] = [
    {
      id: "b7f25641-3a76-47fb-8422-4b5b7fcb59c1",
      title: "Physics Mastery for JEE Main - Class 12",
      description: "Board + JEE integrated physics with daily practice problems and weekend marathon sessions.",
      teacherEmail: "rajesh.kumar@emergeed.in",
      class_level: "Class 12",
      subject: "Physics",
      price: 12999,
      thumbnail: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=250&fit=crop",
      duration: "82 hours",
      total_lectures: 68,
      rating: 4.9,
      total_reviews: 912,
      is_published: true,
    },
    {
      id: "6fa04d6a-351f-49a5-8f70-c416f352f6f9",
      title: "Organic Chemistry Sprint for NEET - Class 12",
      description: "Mechanism-first organic chemistry track with NCERT mapping and high-yield tests.",
      teacherEmail: "anita.sharma@emergeed.in",
      class_level: "Class 12",
      subject: "Chemistry",
      price: 11499,
      thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=250&fit=crop",
      duration: "64 hours",
      total_lectures: 54,
      rating: 4.8,
      total_reviews: 760,
      is_published: true,
    },
    {
      id: "4f2223bf-e8ee-4a4f-a5bc-3603ec2ca1a4",
      title: "Mathematics Rank Booster - Class 12",
      description: "Advanced problem solving for JEE Main with chapter-level timed drills and mock analytics.",
      teacherEmail: "vikram.patel@emergeed.in",
      class_level: "Class 12",
      subject: "Mathematics",
      price: 13499,
      thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop",
      duration: "88 hours",
      total_lectures: 72,
      rating: 4.9,
      total_reviews: 1024,
      is_published: true,
    },
    {
      id: "ac6c30c1-afd8-4e4b-86fb-853da7e7a518",
      title: "Biology Excellence for Boards + NEET - Class 11",
      description: "Biology from basics to NEET level with visual summaries and NCERT-focused revision.",
      teacherEmail: "meera.joshi@emergeed.in",
      class_level: "Class 11",
      subject: "Biology",
      price: 10999,
      thumbnail: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=250&fit=crop",
      duration: "70 hours",
      total_lectures: 58,
      rating: 4.8,
      total_reviews: 648,
      is_published: true,
    },
    {
      id: "3dd6fa60-3f27-40d9-ab84-a4f7416cab18",
      title: "English Communicator - Class 10 CBSE",
      description: "Literature, grammar and writing practice with score-improving answer presentation methods.",
      teacherEmail: "priya.nair@emergeed.in",
      class_level: "Class 10",
      subject: "English",
      price: 7499,
      thumbnail: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop",
      duration: "42 hours",
      total_lectures: 36,
      rating: 4.7,
      total_reviews: 412,
      is_published: true,
    },
    {
      id: "b252f86f-9e4b-4ef1-af2a-008b9777084f",
      title: "Science Foundation - Class 9",
      description: "Strong NCERT science foundation through concept videos, quizzes and practical examples.",
      teacherEmail: "rajesh.kumar@emergeed.in",
      class_level: "Class 9",
      subject: "Physics",
      price: 6999,
      thumbnail: "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?w=400&h=250&fit=crop",
      duration: "46 hours",
      total_lectures: 40,
      rating: 4.7,
      total_reviews: 505,
      is_published: true,
    },
    {
      id: "62135ca8-0fe6-4db1-9f35-7a992eb58d58",
      title: "Accountancy Pro Track - Class 11 Commerce",
      description: "Concept-to-ledger pathway with chapter tests, practical examples and board pattern questions.",
      teacherEmail: "rohan.malhotra@emergeed.in",
      class_level: "Class 11",
      subject: "Commerce",
      price: 9999,
      thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=250&fit=crop",
      duration: "52 hours",
      total_lectures: 44,
      rating: 4.8,
      total_reviews: 338,
      is_published: true,
    },
    {
      id: "f3ad0c26-3ab7-4464-94a8-3b2a12b7f527",
      title: "Computer Science with Python - Class 12",
      description: "Board + practical exam prep with Python coding labs, SQL and project support.",
      teacherEmail: "kavya.iyer@emergeed.in",
      class_level: "Class 12",
      subject: "Computer Science",
      price: 11999,
      thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=250&fit=crop",
      duration: "58 hours",
      total_lectures: 50,
      rating: 4.9,
      total_reviews: 521,
      is_published: true,
    },
  ];

  const lectures: SeedLecture[] = courses.flatMap((course, courseIndex) => {
    const base = courseIndex * 3;
    return [
      {
        id: `00000000-0000-4000-8000-${(base + 1).toString().padStart(12, "0")}`,
        course_id: course.id,
        title: `${course.title} - Concept Class 1`,
        description: "Foundation lesson with solved examples and quick recap notes.",
        video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        duration: 48,
        order_index: 1,
        is_published: true,
      },
      {
        id: `00000000-0000-4000-8000-${(base + 2).toString().padStart(12, "0")}`,
        course_id: course.id,
        title: `${course.title} - Practice Workshop`,
        description: "Guided practice set with exam-level questions and strategy discussion.",
        video_url: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
        duration: 52,
        order_index: 2,
        is_published: true,
      },
      {
        id: `00000000-0000-4000-8000-${(base + 3).toString().padStart(12, "0")}`,
        course_id: course.id,
        title: `${course.title} - Doubt and PYQ Session`,
        description: "Live-style doubt solving and previous-year question walkthrough.",
        video_url: "https://www.youtube.com/watch?v=oHg5SJYRHA0",
        duration: 55,
        order_index: 3,
        is_published: true,
      },
    ];
  });

  // Course IDs shorthand for readability
  const C_PHYSICS12   = "b7f25641-3a76-47fb-8422-4b5b7fcb59c1";
  const C_CHEM12      = "6fa04d6a-351f-49a5-8f70-c416f352f6f9";
  const C_MATH12      = "4f2223bf-e8ee-4a4f-a5bc-3603ec2ca1a4";
  const C_BIO11       = "ac6c30c1-afd8-4e4b-86fb-853da7e7a518";
  const C_ENG10       = "3dd6fa60-3f27-40d9-ab84-a4f7416cab18";
  const C_SCI9        = "b252f86f-9e4b-4ef1-af2a-008b9777084f";
  const C_ACCT11      = "62135ca8-0fe6-4db1-9f35-7a992eb58d58";
  const C_CS12        = "f3ad0c26-3ab7-4464-94a8-3b2a12b7f527";

  const coursePriceMap: Record<string, number> = {
    [C_PHYSICS12]: 12999,
    [C_CHEM12]:    11499,
    [C_MATH12]:    13499,
    [C_BIO11]:     10999,
    [C_ENG10]:      7499,
    [C_SCI9]:       6999,
    [C_ACCT11]:     9999,
    [C_CS12]:      11999,
  };

  // Helper to generate a sequential enrollment UUID
  let eidCounter = 0;
  function eid(): string {
    eidCounter += 1;
    return `eeeeeeee-eeee-4eee-8eee-${eidCounter.toString().padStart(12, "0")}`;
  }

  type EnrollmentInput = { studentEmail: string; course_id: string; date: string; progress: number; status: EnrollmentStatus };

  // ── Oct 2025: ~10 new enrollments ──────────────────────────────────────────
  const oct: EnrollmentInput[] = [
    { studentEmail: "ravi.verma@gmail.com",       course_id: C_ENG10,    date: "2025-10-04", progress: 35, status: "dropped" },
    { studentEmail: "arjun.mehta@gmail.com",      course_id: C_PHYSICS12,date: "2025-10-06", progress: 72, status: "active" },
    { studentEmail: "arjun.mehta@gmail.com",      course_id: C_MATH12,   date: "2025-10-06", progress: 68, status: "active" },
    { studentEmail: "priya.desai@gmail.com",      course_id: C_BIO11,    date: "2025-10-09", progress: 80, status: "active" },
    { studentEmail: "priya.desai@gmail.com",      course_id: C_CHEM12,   date: "2025-10-09", progress: 65, status: "active" },
    { studentEmail: "rohan.gupta@gmail.com",      course_id: C_CS12,     date: "2025-10-12", progress: 55, status: "active" },
    { studentEmail: "neha.sharma@gmail.com",      course_id: C_ENG10,    date: "2025-10-16", progress: 90, status: "completed" },
    { studentEmail: "karan.joshi@gmail.com",      course_id: C_BIO11,    date: "2025-10-19", progress: 60, status: "active" },
    { studentEmail: "divya.pillai@gmail.com",     course_id: C_SCI9,     date: "2025-10-22", progress: 48, status: "active" },
    { studentEmail: "aarav.chaturvedi@gmail.com", course_id: C_PHYSICS12,date: "2025-10-25", progress: 78, status: "active" },
  ];

  // ── Nov 2025: ~15 new enrollments ─────────────────────────────────────────
  const nov: EnrollmentInput[] = [
    { studentEmail: "aditya.nair@gmail.com",      course_id: C_PHYSICS12,date: "2025-11-03", progress: 70, status: "active" },
    { studentEmail: "aditya.nair@gmail.com",      course_id: C_CS12,     date: "2025-11-03", progress: 62, status: "active" },
    { studentEmail: "shreya.agarwal@gmail.com",   course_id: C_BIO11,    date: "2025-11-06", progress: 75, status: "active" },
    { studentEmail: "shreya.agarwal@gmail.com",   course_id: C_CHEM12,   date: "2025-11-06", progress: 58, status: "active" },
    { studentEmail: "vivek.tiwari@gmail.com",     course_id: C_MATH12,   date: "2025-11-09", progress: 66, status: "active" },
    { studentEmail: "vivek.tiwari@gmail.com",     course_id: C_PHYSICS12,date: "2025-11-09", progress: 55, status: "active" },
    { studentEmail: "tanvi.reddy@gmail.com",      course_id: C_ENG10,    date: "2025-11-13", progress: 82, status: "active" },
    { studentEmail: "harsh.patil@gmail.com",      course_id: C_ACCT11,   date: "2025-11-16", progress: 50, status: "active" },
    { studentEmail: "simran.kaur@gmail.com",      course_id: C_MATH12,   date: "2025-11-20", progress: 74, status: "active" },
    { studentEmail: "simran.kaur@gmail.com",      course_id: C_PHYSICS12,date: "2025-11-20", progress: 60, status: "active" },
    { studentEmail: "nikhil.shetty@gmail.com",    course_id: C_ACCT11,   date: "2025-11-23", progress: 45, status: "active" },
    { studentEmail: "pooja.menon@gmail.com",      course_id: C_ENG10,    date: "2025-11-27", progress: 88, status: "active" },
    { studentEmail: "ishita.banerjee@gmail.com",  course_id: C_CHEM12,   date: "2025-11-05", progress: 74, status: "active" },
    { studentEmail: "rishabh.yadav@gmail.com",    course_id: C_BIO11,    date: "2025-11-10", progress: 52, status: "active" },
    { studentEmail: "ananya.naidu@gmail.com",     course_id: C_ACCT11,   date: "2025-11-14", progress: 71, status: "active" },
  ];

  // ── Dec 2025: ~20 new enrollments ─────────────────────────────────────────
  const dec: EnrollmentInput[] = [
    { studentEmail: "rahul.chopra@gmail.com",     course_id: C_PHYSICS12,date: "2025-12-03", progress: 50, status: "active" },
    { studentEmail: "rahul.chopra@gmail.com",     course_id: C_MATH12,   date: "2025-12-03", progress: 44, status: "active" },
    { studentEmail: "anjali.rao@gmail.com",       course_id: C_BIO11,    date: "2025-12-06", progress: 68, status: "active" },
    { studentEmail: "anjali.rao@gmail.com",       course_id: C_CHEM12,   date: "2025-12-06", progress: 55, status: "active" },
    { studentEmail: "siddharth.sen@gmail.com",    course_id: C_CS12,     date: "2025-12-09", progress: 72, status: "active" },
    { studentEmail: "siddharth.sen@gmail.com",    course_id: C_MATH12,   date: "2025-12-09", progress: 60, status: "active" },
    { studentEmail: "kavya.bhat@gmail.com",       course_id: C_ENG10,    date: "2025-12-13", progress: 85, status: "active" },
    { studentEmail: "aman.tripathi@gmail.com",    course_id: C_BIO11,    date: "2025-12-16", progress: 42, status: "active" },
    { studentEmail: "aman.tripathi@gmail.com",    course_id: C_ACCT11,   date: "2025-12-16", progress: 38, status: "active" },
    { studentEmail: "nisha.pandey@gmail.com",     course_id: C_SCI9,     date: "2025-12-20", progress: 55, status: "active" },
    { studentEmail: "zoya.khan@gmail.com",        course_id: C_CS12,     date: "2025-12-02", progress: 83, status: "active" },
    { studentEmail: "manav.singh@gmail.com",      course_id: C_SCI9,     date: "2025-12-15", progress: 49, status: "active" },
    { studentEmail: "sana.fatima@gmail.com",      course_id: C_ENG10,    date: "2025-12-08", progress: 63, status: "active" },
    { studentEmail: "rohan.gupta@gmail.com",      course_id: C_MATH12,   date: "2025-12-11", progress: 57, status: "active" },
    { studentEmail: "karan.joshi@gmail.com",      course_id: C_ACCT11,   date: "2025-12-17", progress: 46, status: "active" },
    { studentEmail: "priya.desai@gmail.com",      course_id: C_CS12,     date: "2025-12-19", progress: 40, status: "active" },
    { studentEmail: "divya.pillai@gmail.com",     course_id: C_ENG10,    date: "2025-12-22", progress: 62, status: "active" },
    { studentEmail: "neha.sharma@gmail.com",      course_id: C_SCI9,     date: "2025-12-24", progress: 70, status: "active" },
    { studentEmail: "ishita.banerjee@gmail.com",  course_id: C_BIO11,    date: "2025-12-04", progress: 58, status: "active" },
    { studentEmail: "vivek.tiwari@gmail.com",     course_id: C_CS12,     date: "2025-12-12", progress: 48, status: "active" },
  ];

  // ── Jan 2026: ~25 new enrollments ─────────────────────────────────────────
  const jan: EnrollmentInput[] = [
    { studentEmail: "varun.malhotra@gmail.com",   course_id: C_PHYSICS12,date: "2026-01-04", progress: 45, status: "active" },
    { studentEmail: "varun.malhotra@gmail.com",   course_id: C_MATH12,   date: "2026-01-04", progress: 38, status: "active" },
    { studentEmail: "swati.kulkarni@gmail.com",   course_id: C_ACCT11,   date: "2026-01-07", progress: 52, status: "active" },
    { studentEmail: "swati.kulkarni@gmail.com",   course_id: C_BIO11,    date: "2026-01-07", progress: 44, status: "active" },
    { studentEmail: "deepak.mishra@gmail.com",    course_id: C_CS12,     date: "2026-01-10", progress: 60, status: "active" },
    { studentEmail: "deepak.mishra@gmail.com",    course_id: C_PHYSICS12,date: "2026-01-10", progress: 48, status: "active" },
    { studentEmail: "ritika.saxena@gmail.com",    course_id: C_ENG10,    date: "2026-01-14", progress: 75, status: "active" },
    { studentEmail: "yash.dubey@gmail.com",       course_id: C_BIO11,    date: "2026-01-17", progress: 55, status: "active" },
    { studentEmail: "yash.dubey@gmail.com",       course_id: C_CHEM12,   date: "2026-01-17", progress: 40, status: "active" },
    { studentEmail: "puja.fernandes@gmail.com",   course_id: C_CS12,     date: "2026-01-21", progress: 65, status: "active" },
    { studentEmail: "puja.fernandes@gmail.com",   course_id: C_MATH12,   date: "2026-01-21", progress: 50, status: "active" },
    { studentEmail: "rahul.chopra@gmail.com",     course_id: C_CS12,     date: "2026-01-08", progress: 42, status: "active" },
    { studentEmail: "anjali.rao@gmail.com",       course_id: C_ACCT11,   date: "2026-01-11", progress: 58, status: "active" },
    { studentEmail: "siddharth.sen@gmail.com",    course_id: C_PHYSICS12,date: "2026-01-15", progress: 50, status: "active" },
    { studentEmail: "kavya.bhat@gmail.com",       course_id: C_SCI9,     date: "2026-01-18", progress: 68, status: "active" },
    { studentEmail: "aman.tripathi@gmail.com",    course_id: C_CS12,     date: "2026-01-22", progress: 44, status: "active" },
    { studentEmail: "harsh.patil@gmail.com",      course_id: C_CHEM12,   date: "2026-01-09", progress: 55, status: "active" },
    { studentEmail: "simran.kaur@gmail.com",      course_id: C_CS12,     date: "2026-01-13", progress: 48, status: "active" },
    { studentEmail: "nikhil.shetty@gmail.com",    course_id: C_BIO11,    date: "2026-01-20", progress: 52, status: "active" },
    { studentEmail: "tanvi.reddy@gmail.com",      course_id: C_SCI9,     date: "2026-01-23", progress: 62, status: "active" },
    { studentEmail: "aditya.nair@gmail.com",      course_id: C_MATH12,   date: "2026-01-06", progress: 55, status: "active" },
    { studentEmail: "shreya.agarwal@gmail.com",   course_id: C_CS12,     date: "2026-01-16", progress: 60, status: "active" },
    { studentEmail: "rohan.gupta@gmail.com",      course_id: C_PHYSICS12,date: "2026-01-19", progress: 45, status: "active" },
    { studentEmail: "neha.sharma@gmail.com",      course_id: C_ACCT11,   date: "2026-01-24", progress: 50, status: "active" },
    { studentEmail: "divya.pillai@gmail.com",     course_id: C_ACCT11,   date: "2026-01-26", progress: 38, status: "active" },
  ];

  // ── Feb 2026: ~28 new enrollments ─────────────────────────────────────────
  const feb: EnrollmentInput[] = [
    { studentEmail: "mihir.jain@gmail.com",       course_id: C_ACCT11,   date: "2026-02-03", progress: 40, status: "active" },
    { studentEmail: "mihir.jain@gmail.com",       course_id: C_CHEM12,   date: "2026-02-03", progress: 35, status: "active" },
    { studentEmail: "sunita.ghosh@gmail.com",     course_id: C_ENG10,    date: "2026-02-06", progress: 55, status: "active" },
    { studentEmail: "sunita.ghosh@gmail.com",     course_id: C_SCI9,     date: "2026-02-06", progress: 48, status: "active" },
    { studentEmail: "tarun.bose@gmail.com",       course_id: C_PHYSICS12,date: "2026-02-09", progress: 50, status: "active" },
    { studentEmail: "tarun.bose@gmail.com",       course_id: C_MATH12,   date: "2026-02-09", progress: 42, status: "active" },
    { studentEmail: "lakshmi.iyer@gmail.com",     course_id: C_BIO11,    date: "2026-02-13", progress: 60, status: "active" },
    { studentEmail: "lakshmi.iyer@gmail.com",     course_id: C_CHEM12,   date: "2026-02-13", progress: 45, status: "active" },
    { studentEmail: "dhruv.arora@gmail.com",      course_id: C_CS12,     date: "2026-02-17", progress: 55, status: "active" },
    { studentEmail: "dhruv.arora@gmail.com",      course_id: C_MATH12,   date: "2026-02-17", progress: 48, status: "active" },
    { studentEmail: "meghna.dutta@gmail.com",     course_id: C_ENG10,    date: "2026-02-20", progress: 65, status: "active" },
    { studentEmail: "varun.malhotra@gmail.com",   course_id: C_CS12,     date: "2026-02-05", progress: 44, status: "active" },
    { studentEmail: "swati.kulkarni@gmail.com",   course_id: C_CS12,     date: "2026-02-11", progress: 38, status: "active" },
    { studentEmail: "deepak.mishra@gmail.com",    course_id: C_MATH12,   date: "2026-02-14", progress: 50, status: "active" },
    { studentEmail: "ritika.saxena@gmail.com",    course_id: C_SCI9,     date: "2026-02-18", progress: 55, status: "active" },
    { studentEmail: "puja.fernandes@gmail.com",   course_id: C_PHYSICS12,date: "2026-02-07", progress: 40, status: "active" },
    { studentEmail: "yash.dubey@gmail.com",       course_id: C_ACCT11,   date: "2026-02-10", progress: 45, status: "active" },
    { studentEmail: "rahul.chopra@gmail.com",     course_id: C_CHEM12,   date: "2026-02-16", progress: 38, status: "active" },
    { studentEmail: "anjali.rao@gmail.com",       course_id: C_CS12,     date: "2026-02-21", progress: 42, status: "active" },
    { studentEmail: "siddharth.sen@gmail.com",    course_id: C_CHEM12,   date: "2026-02-04", progress: 35, status: "active" },
    { studentEmail: "aman.tripathi@gmail.com",    course_id: C_PHYSICS12,date: "2026-02-22", progress: 30, status: "active" },
    { studentEmail: "simran.kaur@gmail.com",      course_id: C_CHEM12,   date: "2026-02-08", progress: 40, status: "active" },
    { studentEmail: "nikhil.shetty@gmail.com",    course_id: C_CS12,     date: "2026-02-15", progress: 35, status: "active" },
    { studentEmail: "harsh.patil@gmail.com",      course_id: C_BIO11,    date: "2026-02-19", progress: 42, status: "active" },
    { studentEmail: "karan.joshi@gmail.com",      course_id: C_CS12,     date: "2026-02-23", progress: 30, status: "active" },
    { studentEmail: "pooja.menon@gmail.com",      course_id: C_SCI9,     date: "2026-02-25", progress: 28, status: "active" },
    { studentEmail: "aditya.nair@gmail.com",      course_id: C_ACCT11,   date: "2026-02-26", progress: 32, status: "active" },
    { studentEmail: "shreya.agarwal@gmail.com",   course_id: C_ACCT11,   date: "2026-02-27", progress: 25, status: "active" },
  ];

  // ── Mar 2026: ~32 new enrollments ─────────────────────────────────────────
  const mar: EnrollmentInput[] = [
    { studentEmail: "kunal.thakur@gmail.com",     course_id: C_PHYSICS12,date: "2026-03-03", progress: 30, status: "active" },
    { studentEmail: "kunal.thakur@gmail.com",     course_id: C_MATH12,   date: "2026-03-03", progress: 25, status: "active" },
    { studentEmail: "roshni.batra@gmail.com",     course_id: C_BIO11,    date: "2026-03-06", progress: 35, status: "active" },
    { studentEmail: "roshni.batra@gmail.com",     course_id: C_CHEM12,   date: "2026-03-06", progress: 28, status: "active" },
    { studentEmail: "mihir.jain@gmail.com",       course_id: C_PHYSICS12,date: "2026-03-04", progress: 22, status: "active" },
    { studentEmail: "sunita.ghosh@gmail.com",     course_id: C_CHEM12,   date: "2026-03-07", progress: 18, status: "active" },
    { studentEmail: "tarun.bose@gmail.com",       course_id: C_CS12,     date: "2026-03-05", progress: 25, status: "active" },
    { studentEmail: "lakshmi.iyer@gmail.com",     course_id: C_ACCT11,   date: "2026-03-08", progress: 30, status: "active" },
    { studentEmail: "dhruv.arora@gmail.com",      course_id: C_PHYSICS12,date: "2026-03-09", progress: 20, status: "active" },
    { studentEmail: "meghna.dutta@gmail.com",     course_id: C_SCI9,     date: "2026-03-10", progress: 22, status: "active" },
    { studentEmail: "varun.malhotra@gmail.com",   course_id: C_CHEM12,   date: "2026-03-02", progress: 18, status: "active" },
    { studentEmail: "swati.kulkarni@gmail.com",   course_id: C_MATH12,   date: "2026-03-04", progress: 20, status: "active" },
    { studentEmail: "deepak.mishra@gmail.com",    course_id: C_BIO11,    date: "2026-03-06", progress: 28, status: "active" },
    { studentEmail: "ritika.saxena@gmail.com",    course_id: C_ACCT11,   date: "2026-03-09", progress: 32, status: "active" },
    { studentEmail: "yash.dubey@gmail.com",       course_id: C_PHYSICS12,date: "2026-03-05", progress: 20, status: "active" },
    { studentEmail: "puja.fernandes@gmail.com",   course_id: C_CHEM12,   date: "2026-03-07", progress: 16, status: "active" },
    { studentEmail: "rahul.chopra@gmail.com",     course_id: C_PHYSICS12,date: "2026-03-11", progress: 15, status: "active" },
    { studentEmail: "anjali.rao@gmail.com",       course_id: C_MATH12,   date: "2026-03-08", progress: 22, status: "active" },
    { studentEmail: "siddharth.sen@gmail.com",    course_id: C_CS12,     date: "2026-03-10", progress: 18, status: "active" },
    { studentEmail: "kavya.bhat@gmail.com",       course_id: C_ACCT11,   date: "2026-03-12", progress: 10, status: "active" },
    { studentEmail: "aman.tripathi@gmail.com",    course_id: C_MATH12,   date: "2026-03-03", progress: 15, status: "active" },
    { studentEmail: "nisha.pandey@gmail.com",     course_id: C_ENG10,    date: "2026-03-09", progress: 20, status: "active" },
    { studentEmail: "simran.kaur@gmail.com",      course_id: C_BIO11,    date: "2026-03-06", progress: 18, status: "active" },
    { studentEmail: "nikhil.shetty@gmail.com",    course_id: C_MATH12,   date: "2026-03-11", progress: 12, status: "active" },
    { studentEmail: "harsh.patil@gmail.com",      course_id: C_PHYSICS12,date: "2026-03-07", progress: 16, status: "active" },
    { studentEmail: "karan.joshi@gmail.com",      course_id: C_MATH12,   date: "2026-03-10", progress: 10, status: "active" },
    { studentEmail: "pooja.menon@gmail.com",      course_id: C_ACCT11,   date: "2026-03-08", progress: 14, status: "active" },
    { studentEmail: "tanvi.reddy@gmail.com",      course_id: C_ACCT11,   date: "2026-03-05", progress: 12, status: "active" },
    { studentEmail: "aditya.nair@gmail.com",      course_id: C_BIO11,    date: "2026-03-12", progress: 8,  status: "active" },
    { studentEmail: "shreya.agarwal@gmail.com",   course_id: C_MATH12,   date: "2026-03-11", progress: 10, status: "active" },
    { studentEmail: "rohan.gupta@gmail.com",      course_id: C_BIO11,    date: "2026-03-04", progress: 20, status: "active" },
    { studentEmail: "priya.desai@gmail.com",      course_id: C_MATH12,   date: "2026-03-13", progress: 5,  status: "active" },
  ];

  const allEnrollmentInputs: EnrollmentInput[] = [...oct, ...nov, ...dec, ...jan, ...feb, ...mar];

  // Deduplicate: keep the first occurrence of each (studentEmail, course_id) pair
  const seenEnrollmentKeys = new Set<string>();
  const dedupedEnrollmentInputs: EnrollmentInput[] = [];
  for (const e of allEnrollmentInputs) {
    const key = `${e.studentEmail}::${e.course_id}`;
    if (!seenEnrollmentKeys.has(key)) {
      seenEnrollmentKeys.add(key);
      dedupedEnrollmentInputs.push(e);
    }
  }

  const enrollments: SeedEnrollment[] = dedupedEnrollmentInputs.map((e) => ({
    id: eid(),
    studentEmail: e.studentEmail,
    course_id: e.course_id,
    enrollment_date: toIso(e.date),
    enrollment_type: Math.random() < 0.7 ? "online" : "offline",
    progress_percentage: e.progress,
    status: e.status,
    completed_at: e.status === "completed" ? toIso(e.date) : null,
  }));

  const assignments: SeedAssignment[] = [
    {
      id: "f6d39057-fda0-4108-9d53-6e0f6cc85647",
      course_id: "b7f25641-3a76-47fb-8422-4b5b7fcb59c1",
      lecture_id: null,
      title: "NLM and Friction Mixed Problem Set",
      description: "Solve 30 mixed conceptual and numerical questions from dynamics and friction.",
      max_marks: 60,
      due_date: toIso("2026-03-21"),
      createdByEmail: "rajesh.kumar@emergeed.in",
    },
    {
      id: "d69e265c-4728-4736-b5df-3edcb8f968e0",
      course_id: "4f2223bf-e8ee-4a4f-a5bc-3603ec2ca1a4",
      lecture_id: null,
      title: "Definite Integration Timed Worksheet",
      description: "Timed worksheet with previous-year patterns and mixed-level integration tasks.",
      max_marks: 50,
      due_date: toIso("2026-03-18"),
      createdByEmail: "vikram.patel@emergeed.in",
    },
    {
      id: "7d723ca6-5adf-444d-a2b9-8987a0f4ecd8",
      course_id: "6fa04d6a-351f-49a5-8f70-c416f352f6f9",
      lecture_id: null,
      title: "GOC Assertion-Reason Quiz",
      description: "Evaluate concepts of electron effects and intermediates through assertion-reason format.",
      max_marks: 40,
      due_date: toIso("2026-03-16"),
      createdByEmail: "anita.sharma@emergeed.in",
    },
    {
      id: "7eb3fe47-87af-410f-af84-b87d85e14f8e",
      course_id: "f3ad0c26-3ab7-4464-94a8-3b2a12b7f527",
      lecture_id: null,
      title: "Python File Handling Lab Task",
      description: "Build a mini file-based result tracker using menu-driven Python code.",
      max_marks: 30,
      due_date: toIso("2026-03-24"),
      createdByEmail: "kavya.iyer@emergeed.in",
    },
  ];

  const submissions: SeedSubmission[] = [
    {
      id: "4a65517d-9c8a-4963-b7b3-eb2f532f6e16",
      assignment_id: "d69e265c-4728-4736-b5df-3edcb8f968e0",
      studentEmail: "aarav.chaturvedi@gmail.com",
      submission_text: "Integrated by parts and substitution methods with final checked answers.",
      status: "graded",
      score: 43,
      feedback: "Excellent process and accuracy. Keep improving speed.",
      submitted_at: toIso("2026-03-15"),
      graded_at: toIso("2026-03-16"),
      gradedByEmail: "vikram.patel@emergeed.in",
    },
    {
      id: "eaf95d13-cbfd-48c7-a5c6-e81037af18bd",
      assignment_id: "7d723ca6-5adf-444d-a2b9-8987a0f4ecd8",
      studentEmail: "ishita.banerjee@gmail.com",
      submission_text: "Attached approach notes for all assertion-reason chemistry questions.",
      status: "submitted",
      score: null,
      feedback: null,
      submitted_at: toIso("2026-03-14"),
      graded_at: null,
      gradedByEmail: null,
    },
    {
      id: "c25326fa-8c71-4f75-9397-b88e19c5f09a",
      assignment_id: "f6d39057-fda0-4108-9d53-6e0f6cc85647",
      studentEmail: "aarav.chaturvedi@gmail.com",
      submission_text: "Working through all numericals, pending final section upload.",
      status: "pending",
      score: null,
      feedback: null,
      submitted_at: null,
      graded_at: null,
      gradedByEmail: null,
    },
  ];

  const announcements: SeedAnnouncement[] = [
    {
      id: "1a9f50af-bc6b-47d4-a504-f269f322d95b",
      title: "New JEE Crash Batch Opening",
      message: "Evening crash batch for JEE Main 2026 starts on 18 March. Seats are limited.",
      course_id: "b7f25641-3a76-47fb-8422-4b5b7fcb59c1",
      createdByEmail: "admin@emergeed.in",
    },
    {
      id: "90294bc7-fb21-4bc9-a1f7-b0702f8db415",
      title: "Parent-Teacher Academic Meet",
      message: "Online PTM for Class 10 and Class 12 will be held on Sunday at 11:00 AM.",
      course_id: null,
      createdByEmail: "admin@emergeed.in",
    },
    {
      id: "00cca5da-cbc2-4773-9f1d-b38dc5c16ef9",
      title: "NEET Biology Test Series Released",
      message: "Chapter-wise NEET Biology tests with instant analytics are now live on dashboard.",
      course_id: "ac6c30c1-afd8-4e4b-86fb-853da7e7a518",
      createdByEmail: "admin@emergeed.in",
    },
    {
      id: "2959ec71-5c8a-45a8-bd71-af11385ca6d0",
      title: "Holi Break Schedule",
      message: "Live classes remain paused on 14 March. Recorded lectures stay accessible.",
      course_id: null,
      createdByEmail: "admin@emergeed.in",
    },
  ];

  const payments: SeedPayment[] = enrollments.map((enrollment, index) => {
    const isDropped = enrollment.status === "dropped";
    const completed = !isDropped;
    const method = index % 3 === 0 ? "UPI" : index % 3 === 1 ? "Card" : "Net Banking";

    return {
      id: `11111111-1111-4111-8111-${(index + 1).toString().padStart(12, "0")}`,
      enrollment_id: enrollment.id,
      studentEmail: enrollment.studentEmail,
      course_id: enrollment.course_id,
      amount: coursePriceMap[enrollment.course_id] || 9999,
      status: completed ? "completed" : "pending",
      payment_method: completed ? method : null,
      transaction_id: completed ? `EMG2026TXN${(10000 + index).toString()}` : null,
      payment_date: completed ? enrollment.enrollment_date : null,
    };
  });

  console.log("\nSeeding EmergeEd data...\n");

  const authUserIds = new Map<string, string>();

  const { data: authUsersData, error: authUsersError } = await supabase.auth.admin.listUsers({
    page: 1,
    perPage: 1000,
  });

  if (authUsersError) {
    throw new Error(`Failed to list auth users: ${authUsersError.message}`);
  }

  const existingAuthByEmail = new Map<string, string>();
  for (const user of authUsersData.users) {
    if (user.email) {
      existingAuthByEmail.set(user.email.toLowerCase(), user.id);
    }
  }

  for (const user of users) {
    const emailKey = user.email.toLowerCase();
    let userId = existingAuthByEmail.get(emailKey);

    if (!userId) {
      const { data, error } = await supabase.auth.admin.createUser({
        email: user.email,
        password: defaultPassword,
        email_confirm: true,
        user_metadata: { full_name: user.full_name },
      });

      if (error || !data.user) {
        throw new Error(`Failed to create auth user for ${user.email}: ${error?.message || "Unknown error"}`);
      }

      userId = data.user.id;
      existingAuthByEmail.set(emailKey, userId);
      console.log(`Created auth user: ${user.email}`);
    }

    authUserIds.set(user.email, userId);
  }

  const userRows = users.map((u) => ({
    id: authUserIds.get(u.email),
    email: u.email,
    full_name: u.full_name,
    avatar: u.avatar,
    role: u.role,
    status: u.status,
  }));

  const { error: usersUpsertError } = await supabase.from("users").upsert(userRows, { onConflict: "id" });
  if (usersUpsertError) {
    throw new Error(`Failed to upsert users table: ${usersUpsertError.message}`);
  }
  console.log(`Upserted users: ${userRows.length}`);

  const teacherRows = teachers.map((t) => ({
    id: authUserIds.get(t.email),
    subject: t.subject,
    experience: t.experience,
    bio: t.bio,
    rating: t.rating,
    total_students: 0,
    total_courses: 0,
  }));

  const { error: teachersError } = await supabase.from("teachers").upsert(teacherRows, { onConflict: "id" });
  if (teachersError) {
    throw new Error(`Failed to upsert teachers table: ${teachersError.message}`);
  }
  console.log(`Upserted teachers: ${teacherRows.length}`);

  const studentRows = students.map((s) => ({
    id: authUserIds.get(s.email),
    class_level: s.class_level,
    phone: s.phone,
    parent_email: s.parent_email,
    joined_date: s.joined_date,
  }));

  const { error: studentsError } = await supabase.from("students").upsert(studentRows, { onConflict: "id" });
  if (studentsError) {
    throw new Error(`Failed to upsert students table: ${studentsError.message}`);
  }
  console.log(`Upserted students: ${studentRows.length}`);

  const courseRows = courses.map((c) => ({
    id: c.id,
    title: c.title,
    description: c.description,
    teacher_id: authUserIds.get(c.teacherEmail),
    class_level: c.class_level,
    subject: c.subject,
    price: c.price,
    thumbnail: c.thumbnail,
    duration: c.duration,
    total_lectures: c.total_lectures,
    rating: c.rating,
    total_reviews: c.total_reviews,
    total_enrolled: 0,
    is_published: c.is_published,
  }));

  const { error: coursesError } = await supabase.from("courses").upsert(courseRows, { onConflict: "id" });
  if (coursesError) {
    throw new Error(`Failed to upsert courses table: ${coursesError.message}`);
  }
  console.log(`Upserted courses: ${courseRows.length}`);

  const { error: lecturesError } = await supabase.from("lectures").upsert(lectures, { onConflict: "id" });
  if (lecturesError) {
    throw new Error(`Failed to upsert lectures table: ${lecturesError.message}`);
  }
  console.log(`Upserted lectures: ${lectures.length}`);

  const enrollmentRows = enrollments.map((e) => ({
    id: e.id,
    student_id: authUserIds.get(e.studentEmail),
    course_id: e.course_id,
    enrollment_date: e.enrollment_date,
    enrollment_type: e.enrollment_type,
    progress_percentage: e.progress_percentage,
    status: e.status,
    completed_at: e.completed_at,
  }));

  // Clear existing enrollments and payments to avoid unique constraint conflicts on re-seed
  const { error: deletePaymentsError } = await supabase.from("payments").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  if (deletePaymentsError) throw new Error(`Failed to clear payments: ${deletePaymentsError.message}`);
  const { error: deleteEnrollmentsError } = await supabase.from("enrollments").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  if (deleteEnrollmentsError) throw new Error(`Failed to clear enrollments: ${deleteEnrollmentsError.message}`);
  console.log("Cleared existing enrollments and payments");

  const { error: enrollmentsError } = await supabase.from("enrollments").upsert(enrollmentRows, { onConflict: "id" });
  if (enrollmentsError) {
    throw new Error(`Failed to upsert enrollments table: ${enrollmentsError.message}`);
  }
  console.log(`Upserted enrollments: ${enrollmentRows.length}`);

  const assignmentRows = assignments.map((a) => ({
    id: a.id,
    course_id: a.course_id,
    lecture_id: a.lecture_id,
    title: a.title,
    description: a.description,
    max_marks: a.max_marks,
    due_date: a.due_date,
    created_by: authUserIds.get(a.createdByEmail),
  }));

  const { error: assignmentsError } = await supabase.from("assignments").upsert(assignmentRows, { onConflict: "id" });
  if (assignmentsError) {
    throw new Error(`Failed to upsert assignments table: ${assignmentsError.message}`);
  }
  console.log(`Upserted assignments: ${assignmentRows.length}`);

  const submissionRows = submissions.map((s) => ({
    id: s.id,
    assignment_id: s.assignment_id,
    student_id: authUserIds.get(s.studentEmail),
    submission_url: null,
    submission_text: s.submission_text,
    status: s.status,
    score: s.score,
    feedback: s.feedback,
    submitted_at: s.submitted_at,
    graded_at: s.graded_at,
    graded_by: s.gradedByEmail ? authUserIds.get(s.gradedByEmail) : null,
  }));

  const { error: submissionsError } = await supabase
    .from("assignment_submissions")
    .upsert(submissionRows, { onConflict: "id" });
  if (submissionsError) {
    throw new Error(`Failed to upsert assignment_submissions table: ${submissionsError.message}`);
  }
  console.log(`Upserted assignment submissions: ${submissionRows.length}`);

  const announcementRows = announcements.map((a) => ({
    id: a.id,
    title: a.title,
    message: a.message,
    course_id: a.course_id,
    created_by: authUserIds.get(a.createdByEmail),
  }));

  const { error: announcementsError } = await supabase
    .from("announcements")
    .upsert(announcementRows, { onConflict: "id" });
  if (announcementsError) {
    throw new Error(`Failed to upsert announcements table: ${announcementsError.message}`);
  }
  console.log(`Upserted announcements: ${announcementRows.length}`);

  const paymentRows = payments.map((p) => ({
    id: p.id,
    enrollment_id: p.enrollment_id,
    student_id: authUserIds.get(p.studentEmail),
    course_id: p.course_id,
    amount: p.amount,
    status: p.status,
    payment_method: p.payment_method,
    transaction_id: p.transaction_id,
    payment_date: p.payment_date,
  }));

  const { error: paymentsError } = await supabase.from("payments").upsert(paymentRows, { onConflict: "id" });
  if (paymentsError) {
    throw new Error(`Failed to upsert payments table: ${paymentsError.message}`);
  }
  console.log(`Upserted payments: ${paymentRows.length}`);

  const activeEnrollmentCounts = new Map<string, number>();
  for (const e of enrollments) {
    if (e.status !== "dropped") {
      activeEnrollmentCounts.set(e.course_id, (activeEnrollmentCounts.get(e.course_id) || 0) + 1);
    }
  }

  for (const course of courses) {
    const totalEnrolled = activeEnrollmentCounts.get(course.id) || 0;
    const { error } = await supabase
      .from("courses")
      .update({ total_enrolled: totalEnrolled })
      .eq("id", course.id);

    if (error) {
      throw new Error(`Failed to update enrollment count for course ${course.title}: ${error.message}`);
    }
  }

  const teacherCourseCounts = new Map<string, number>();
  const teacherStudentCounts = new Map<string, number>();

  for (const course of courses) {
    const teacherId = authUserIds.get(course.teacherEmail);
    if (!teacherId) continue;

    teacherCourseCounts.set(teacherId, (teacherCourseCounts.get(teacherId) || 0) + 1);
    teacherStudentCounts.set(
      teacherId,
      (teacherStudentCounts.get(teacherId) || 0) + (activeEnrollmentCounts.get(course.id) || 0)
    );
  }

  for (const teacher of teachers) {
    const teacherId = authUserIds.get(teacher.email);
    if (!teacherId) continue;

    const { error } = await supabase
      .from("teachers")
      .update({
        total_courses: teacherCourseCounts.get(teacherId) || 0,
        total_students: teacherStudentCounts.get(teacherId) || 0,
      })
      .eq("id", teacherId);

    if (error) {
      throw new Error(`Failed to refresh teacher counters for ${teacher.email}: ${error.message}`);
    }
  }

  console.log("\nSeed complete.");
  console.log("Default user password:", defaultPassword);
  console.log("Data covers public pages, student area, teacher area, and admin panel entities.\n");
}

main().catch((error) => {
  console.error("Seed failed:", error.message || error);
  process.exit(1);
});
