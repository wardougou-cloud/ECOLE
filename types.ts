
export type EducationLevel = 'MATERNELLE' | 'PRIMAIRE' | 'SECONDAIRE' | 'LYCEE' | 'BTS';

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  level: EducationLevel;
  class: string;
  enrollmentDate: string;
  status: 'ACTIVE' | 'INACTIVE';
  avatar?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  detailedSubjects?: string[];
  levels: EducationLevel[];
  email: string;
  personalNote?: string;
  servicePeriod: string; // ex: '2023-2024'
  hireDate: string; // ex: '2023-09-01'
}

export interface Grade {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  coefficient: number;
  period: string; // ex: 'Trimestre 1', 'Semestre 2'
  date: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  occupancyRate: number;
  financialGrowth: number;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  category: 'ADMIN' | 'ACADEMIC' | 'FINANCIAL';
}
