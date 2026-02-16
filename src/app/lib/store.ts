
export type UserRole = 'Admin' | 'Faculty';

export interface Student {
  id: string;
  name: string;
  department: string;
  class: string;
  section: string;
  email: string;
  contact: string;
  status: 'Active' | 'Inactive';
  overallAttendance: number; // Percentage
}

export interface AttendanceRecord {
  studentId: string;
  status: 'Present' | 'Absent' | 'Late';
  date: string;
  subjectId: string;
}

export const INITIAL_STUDENTS: Student[] = [
  { id: 'S1001', name: 'Alice Thompson', department: 'Computer Science', class: 'BS-CS', section: 'A', email: 'alice@example.com', contact: '123-456-7890', status: 'Active', overallAttendance: 92 },
  { id: 'S1002', name: 'Bob Roberts', department: 'Computer Science', class: 'BS-CS', section: 'A', email: 'bob@example.com', contact: '123-456-7891', status: 'Active', overallAttendance: 68 },
  { id: 'S1003', name: 'Charlie Davis', department: 'Mechanical Eng.', class: 'BS-ME', section: 'B', email: 'charlie@example.com', contact: '123-456-7892', status: 'Active', overallAttendance: 85 },
  { id: 'S1004', name: 'Diana Prince', department: 'Mechanical Eng.', class: 'BS-ME', section: 'B', email: 'diana@example.com', contact: '123-456-7893', status: 'Active', overallAttendance: 74 },
  { id: 'S1005', name: 'Ethan Hunt', department: 'Computer Science', class: 'BS-CS', section: 'C', email: 'ethan@example.com', contact: '123-456-7894', status: 'Active', overallAttendance: 95 },
  { id: 'S1006', name: 'Fiona Gallagher', department: 'Electrical Eng.', class: 'BS-EE', section: 'A', email: 'fiona@example.com', contact: '123-456-7895', status: 'Inactive', overallAttendance: 45 },
];

export const SUBJECTS = [
  { id: 'CS101', name: 'Introduction to Programming' },
  { id: 'ME202', name: 'Thermodynamics' },
  { id: 'EE303', name: 'Digital Logic Design' },
];
