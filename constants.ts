
import { EducationLevel, Student, Teacher, ActivityLog, Grade } from './types';

export const LEVELS: { id: EducationLevel; label: string; color: string; description: string }[] = [
  { id: 'MATERNELLE', label: 'Maternelle (Jardinage)', color: 'bg-pink-500', description: 'Éveil, motricité et premiers apprentissages.' },
  { id: 'PRIMAIRE', label: 'Primaire', color: 'bg-blue-500', description: 'Bases fondamentales : lecture, écriture et calcul.' },
  { id: 'SECONDAIRE', label: 'Secondaire', color: 'bg-indigo-500', description: 'Approfondissement des matières générales.' },
  { id: 'LYCEE', label: 'Lycée', color: 'bg-purple-500', description: 'Préparation au Baccalauréat et spécialisation.' },
  { id: 'BTS', label: 'BTS', color: 'bg-emerald-600', description: 'Formation professionnelle supérieure Bac+2.' },
];

export const MOCK_STUDENTS: Student[] = [
  { id: '1', firstName: 'Jean', lastName: 'Dupont', birthDate: '2010-05-12', level: 'SECONDAIRE', class: '4ème A', enrollmentDate: '2023-09-01', status: 'ACTIVE' },
  { id: '2', firstName: 'Marie', lastName: 'Curie', birthDate: '2015-11-20', level: 'PRIMAIRE', class: 'CE2', enrollmentDate: '2022-09-01', status: 'ACTIVE' },
  { id: '3', firstName: 'Lucas', lastName: 'Martin', birthDate: '2004-02-15', level: 'BTS', class: 'BTS SIO 1', enrollmentDate: '2023-09-01', status: 'ACTIVE' },
  { id: '4', firstName: 'Zoé', lastName: 'Petit', birthDate: '2020-08-10', level: 'MATERNELLE', class: 'Grande Section', enrollmentDate: '2024-09-01', status: 'ACTIVE' },
];

export const MOCK_GRADES: Grade[] = [
  { id: 'g1', studentId: '1', subject: 'Mathématiques', score: 14.5, coefficient: 4, period: 'Trimestre 2', date: '2024-02-10' },
  { id: 'g2', studentId: '1', subject: 'Français', score: 12, coefficient: 3, period: 'Trimestre 2', date: '2024-02-12' },
  { id: 'g3', studentId: '1', subject: 'Histoire-Géo', score: 16, coefficient: 2, period: 'Trimestre 2', date: '2024-02-15' },
  { id: 'g4', studentId: '3', subject: 'Développement Informatique', score: 18, coefficient: 6, period: 'Semestre 1', date: '2024-01-20' },
  { id: 'g5', studentId: '3', subject: 'Anglais Technique', score: 15.5, coefficient: 2, period: 'Semestre 1', date: '2024-01-22' },
];

export const MOCK_TEACHERS: Teacher[] = [
  { 
    id: 't1', 
    name: 'M. Lefebvre', 
    subject: 'Mathématiques', 
    detailedSubjects: ['Algèbre', 'Géométrie', 'Statistiques', 'Algorithmique'],
    levels: ['SECONDAIRE', 'LYCEE'], 
    email: 'lefebvre@edu.fr',
    personalNote: 'Excellent retour des parents sur les cours de soutien.',
    servicePeriod: '2023-2024',
    hireDate: '2023-08-15'
  },
  { 
    id: 't2', 
    name: 'Mme Bernard', 
    subject: 'Français', 
    detailedSubjects: ['Littérature classique', 'Grammaire', 'Expression orale'],
    levels: ['PRIMAIRE', 'SECONDAIRE'], 
    email: 'bernard@edu.fr',
    personalNote: 'Coordinatrice du projet théâtre cette année.',
    servicePeriod: '2022-2024',
    hireDate: '2022-09-01'
  },
];

export const RECENT_ACTIVITIES: ActivityLog[] = [
  { id: 'a1', user: 'Admin', action: 'Nouvelle inscription : Alice V.', timestamp: 'Il y a 2h', category: 'ADMIN' },
  { id: 'a2', user: 'Comptable', action: 'Paiement frais BTS validé', timestamp: 'Il y a 4h', category: 'FINANCIAL' },
  { id: 'a3', user: 'Directeur', action: 'Réunion pédagogique planifiée', timestamp: 'Hier', category: 'ACADEMIC' },
];
