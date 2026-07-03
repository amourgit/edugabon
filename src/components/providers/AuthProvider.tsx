import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Teacher, EnrollmentRequest, SessionReport } from '../../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: 'parent' | 'teacher' | 'admin') => Promise<boolean>;
  logout: () => void;
  teachers: Teacher[];
  enrollments: EnrollmentRequest[];
  sessions: SessionReport[];
  addEnrollment: (request: Omit<EnrollmentRequest, 'id' | 'createdAt' | 'trackingNumber' | 'status' | 'paymentStatus'>) => EnrollmentRequest;
  matchTeacher: (requestId: string, teacherId: string) => void;
  addSession: (report: Omit<SessionReport, 'id' | 'status' | 'earnings'>) => void;
  approveSession: (sessionId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SEED_TEACHERS: Teacher[] = [
  {
    id: 't1',
    name: 'M. Jean-Marc Mba',
    email: 'mba.prof@edugabon.ga',
    phone: '+241 077 45 89 12',
    subjects: ['Mathématiques', 'Physique-Chimie'],
    bio: 'Ancien professeur certifié du Lycée National Léon Mba. Expert en préparation au BEPC et Baccalauréat S.',
    rating: 4.9,
    approved: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 't2',
    name: 'Mme. Sylvia Obiang',
    email: 'obiang.sylvia@edugabon.ga',
    phone: '+241 066 12 34 56',
    subjects: ['Français', 'Histoire-Géographie', 'Aide aux devoirs'],
    bio: 'Diplômée de l’École Normale Supérieure (ENS) de Libreville. Spécialiste de l’accompagnement du primaire au collège.',
    rating: 4.8,
    approved: true,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 't3',
    name: 'M. David Ndong',
    email: 'ndong.david@edugabon.ga',
    phone: '+241 074 88 99 00',
    subjects: ['Anglais', 'Espagnol'],
    bio: 'Titulaire d’un Master en Didactique de l’Anglais à l’Université Omar Bongo. 8 ans d’expérience en cours particuliers.',
    rating: 4.7,
    approved: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 't4',
    name: 'Mme. Chantal Bouanga',
    email: 'chantal.b@edugabon.ga',
    phone: '+241 065 55 44 33',
    subjects: ['SVT', 'Chimie'],
    bio: 'Professeur passionnée de SVT. Prépare efficacement les élèves de Terminale D aux épreuves pratiques et théoriques.',
    rating: 4.9,
    approved: true,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80',
  }
];

const SEED_ENROLLMENTS: EnrollmentRequest[] = [
  {
    id: 'e1',
    parentName: 'Mme. Marie-Claire Ondo',
    parentEmail: 'ondo.mc@gmail.com',
    parentPhone: '+241 077 11 22 33',
    parentAddress: 'Angondjé (Château)',
    studentName: 'Yannick Ondo',
    studentLevel: '3ème (Collège)',
    subjects: ['Mathématiques', 'Physique-Chimie'],
    frequency: '2 fois par semaine',
    status: 'matched',
    teacherId: 't1',
    createdAt: '2026-06-25T14:30:00Z',
    trackingNumber: 'EDU-2026-1594',
    paymentStatus: 'paid',
    paymentNumber: '077112233',
  },
  {
    id: 'e2',
    parentName: 'M. Hugues Kombila',
    parentEmail: 'kombila.h@gmail.com',
    parentPhone: '+241 066 99 88 77',
    parentAddress: 'Nzeng-Ayong',
    studentName: 'Grace Kombila',
    studentLevel: 'CM2 (Primaire)',
    subjects: ['Français', 'Aide aux devoirs'],
    frequency: '3 fois par semaine',
    status: 'pending',
    createdAt: '2026-07-01T09:15:00Z',
    trackingNumber: 'EDU-2026-8411',
    paymentStatus: 'paid',
    paymentNumber: '066998877',
  }
];

const SEED_SESSIONS: SessionReport[] = [
  {
    id: 's1',
    enrollmentId: 'e1',
    studentName: 'Yannick Ondo',
    teacherName: 'M. Jean-Marc Mba',
    date: '2026-06-28',
    duration: 2,
    topic: 'Équations du second degré et factorisation',
    performanceRating: 4,
    feedback: 'Yannick a bien assimilé la méthode du discriminant. Nous avons fait des exercices d’application du brevet. Il doit continuer à réviser ses tables de multiplication.',
    status: 'approved',
    earnings: 20000,
  },
  {
    id: 's2',
    enrollmentId: 'e1',
    studentName: 'Yannick Ondo',
    teacherName: 'M. Jean-Marc Mba',
    date: '2026-07-02',
    duration: 2,
    topic: 'Loi d’Ohm et calculs de résistance',
    performanceRating: 5,
    feedback: 'Excellente séance. Yannick a parfaitement compris comment manipuler la formule U = R x I. Très motivé aujourd’hui !',
    status: 'pending_admin',
    earnings: 20000,
  }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('edugabon_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('edugabon_teachers');
    return saved ? JSON.parse(saved) : SEED_TEACHERS;
  });

  const [enrollments, setEnrollments] = useState<EnrollmentRequest[]>(() => {
    const saved = localStorage.getItem('edugabon_enrollments');
    return saved ? JSON.parse(saved) : SEED_ENROLLMENTS;
  });

  const [sessions, setSessions] = useState<SessionReport[]>(() => {
    const saved = localStorage.getItem('edugabon_sessions');
    return saved ? JSON.parse(saved) : SEED_SESSIONS;
  });

  useEffect(() => {
    localStorage.setItem('edugabon_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('edugabon_enrollments', JSON.stringify(enrollments));
  }, [enrollments]);

  useEffect(() => {
    localStorage.setItem('edugabon_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const login = async (email: string, role: 'parent' | 'teacher' | 'admin'): Promise<boolean> => {
    // Return mock users based on email or role selection
    let mockUser: User | null = null;
    
    if (role === 'admin') {
      mockUser = {
        id: 'u_admin',
        email: email || 'admin@edugabon.ga',
        name: 'Direction EduGabon',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80'
      };
    } else if (role === 'teacher') {
      // Find teacher or mock
      const matchedTeacher = teachers.find(t => t.email.toLowerCase() === email.toLowerCase()) || teachers[0];
      mockUser = {
        id: matchedTeacher.id,
        email: matchedTeacher.email,
        name: matchedTeacher.name,
        role: 'teacher',
        avatar: matchedTeacher.avatar
      };
    } else {
      // Parent
      mockUser = {
        id: 'u_parent_mc',
        email: email || 'ondo.mc@gmail.com',
        name: 'Mme. Marie-Claire Ondo',
        role: 'parent',
        avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=150&h=150&q=80'
      };
    }

    setUser(mockUser);
    localStorage.setItem('edugabon_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('edugabon_user');
  };

  const addEnrollment = (requestData: Omit<EnrollmentRequest, 'id' | 'createdAt' | 'trackingNumber' | 'status' | 'paymentStatus'>) => {
    const trackingNum = `EDU-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newEnrollment: EnrollmentRequest = {
      ...requestData,
      id: `e_${Date.now()}`,
      status: 'pending',
      paymentStatus: 'paid', // All web demo payments auto-validate
      createdAt: new Date().toISOString(),
      trackingNumber: trackingNum,
    };
    
    setEnrollments(prev => [newEnrollment, ...prev]);
    return newEnrollment;
  };

  const matchTeacher = (requestId: string, teacherId: string) => {
    setEnrollments(prev => prev.map(req => {
      if (req.id === requestId) {
        return { ...req, status: 'matched', teacherId };
      }
      return req;
    }));
  };

  const addSession = (reportData: Omit<SessionReport, 'id' | 'status' | 'earnings'>) => {
    const ratePerHour = 10000; // 10k FCFA per hour standard
    const earnings = reportData.duration * ratePerHour;
    
    const newSession: SessionReport = {
      ...reportData,
      id: `s_${Date.now()}`,
      status: 'pending_admin',
      earnings,
    };
    
    setSessions(prev => [newSession, ...prev]);
  };

  const approveSession = (sessionId: string) => {
    setSessions(prev => prev.map(sess => {
      if (sess.id === sessionId) {
        return { ...sess, status: 'approved' };
      }
      return sess;
    }));
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      teachers,
      enrollments,
      sessions,
      addEnrollment,
      matchTeacher,
      addSession,
      approveSession,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
