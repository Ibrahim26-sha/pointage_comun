export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  studentId?: string;
  createdAt: Date;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  studentId: string;
  createdAt: Date;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  status: 'present' | 'absent';
  reason?: string;
  date: Date;
  createdAt: Date;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: {
    name: string;
    email: string;
    studentId: string;
    password: string;
  }) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

export interface AttendanceStats {
  totalDays: number;
  presentDays: number;
  absentDays: number;
  attendanceRate: number;
}