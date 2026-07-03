export type UserRole = 'parent' | 'teacher' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  level: string; // Primaire, Collège, Lycée
  age: number;
}

export interface Parent {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string; // District in Libreville
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  bio: string;
  rating: number;
  approved: boolean;
  avatar: string;
}

export interface EnrollmentRequest {
  id: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  parentAddress: string;
  studentName: string;
  studentLevel: string;
  subjects: string[];
  frequency: string; // e.g. "2 fois par semaine"
  status: 'pending' | 'matched';
  teacherId?: string;
  createdAt: string;
  trackingNumber: string;
  paymentStatus: 'paid' | 'pending';
  paymentNumber?: string;
}

export interface SessionReport {
  id: string;
  enrollmentId: string;
  studentName: string;
  teacherName: string;
  date: string;
  duration: number; // in hours
  topic: string;
  performanceRating: number; // 1 to 5
  feedback: string;
  status: 'pending_admin' | 'approved';
  earnings: number;
}
