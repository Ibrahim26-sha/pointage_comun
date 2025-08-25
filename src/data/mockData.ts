import { User, Student, AttendanceRecord } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin Principal',
    email: 'admin@school.fr',
    role: 'admin',
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Marie Dubois',
    email: 'marie.dubois@student.fr',
    role: 'student',
    studentId: 'STU001',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '3',
    name: 'Pierre Martin',
    email: 'pierre.martin@student.fr',
    role: 'student',
    studentId: 'STU002',
    createdAt: new Date('2024-01-16')
  },
  {
    id: '4',
    name: 'Sophie Leroux',
    email: 'sophie.leroux@student.fr',
    role: 'student',
    studentId: 'STU003',
    createdAt: new Date('2024-01-17')
  },
  {
    id: '5',
    name: 'Thomas Durand',
    email: 'thomas.durand@student.fr',
    role: 'student',
    studentId: 'STU004',
    createdAt: new Date('2024-01-18')
  }
];

export const mockStudents: Student[] = mockUsers
  .filter(user => user.role === 'student')
  .map(user => ({
    id: user.id,
    name: user.name,
    email: user.email,
    studentId: user.studentId!,
    createdAt: user.createdAt
  }));

export const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: '1',
    studentId: '2',
    studentName: 'Marie Dubois',
    status: 'present',
    date: new Date('2024-03-01'),
    createdAt: new Date('2024-03-01T09:00:00')
  },
  {
    id: '2',
    studentId: '3',
    studentName: 'Pierre Martin',
    status: 'absent',
    reason: 'Rendez-vous médical',
    date: new Date('2024-03-01'),
    createdAt: new Date('2024-03-01T09:15:00')
  },
  {
    id: '3',
    studentId: '4',
    studentName: 'Sophie Leroux',
    status: 'present',
    date: new Date('2024-03-01'),
    createdAt: new Date('2024-03-01T09:30:00')
  },
  {
    id: '4',
    studentId: '2',
    studentName: 'Marie Dubois',
    status: 'absent',
    reason: 'Maladie',
    date: new Date('2024-03-02'),
    createdAt: new Date('2024-03-02T09:00:00')
  },
  {
    id: '5',
    studentId: '3',
    studentName: 'Pierre Martin',
    status: 'present',
    date: new Date('2024-03-02'),
    createdAt: new Date('2024-03-02T09:15:00')
  }
];