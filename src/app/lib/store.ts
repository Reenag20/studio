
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
  { id: 'S1001', name: 'Ananya Iyer', department: 'Computer Science', class: 'BS-CS', section: 'A', email: 'ananya.iyer@university.edu', contact: '98765-43210', status: 'Active', overallAttendance: 92 },
  { id: 'S1002', name: 'Rahul Sharma', department: 'Computer Science', class: 'BS-CS', section: 'A', email: 'rahul.sharma@university.edu', contact: '98765-43211', status: 'Active', overallAttendance: 68 },
  { id: 'S1003', name: 'Vikram Singh', department: 'Mechanical Eng.', class: 'BS-ME', section: 'B', email: 'vikram.singh@university.edu', contact: '98765-43212', status: 'Active', overallAttendance: 85 },
  { id: 'S1004', name: 'Priya Patel', department: 'Mechanical Eng.', class: 'BS-ME', section: 'B', email: 'priya.patel@university.edu', contact: '98765-43213', status: 'Active', overallAttendance: 74 },
  { id: 'S1005', name: 'Aarav Mehta', department: 'Computer Science', class: 'BS-CS', section: 'C', email: 'aarav.mehta@university.edu', contact: '98765-43214', status: 'Active', overallAttendance: 95 },
  { id: 'S1006', name: 'Sneha Reddy', department: 'Electrical Eng.', class: 'BS-EE', section: 'A', email: 'sneha.reddy@university.edu', contact: '98765-43215', status: 'Inactive', overallAttendance: 45 },
];

export const SUBJECTS = [
  { id: 'CS101', name: 'Introduction to Programming' },
  { id: 'ME202', name: 'Thermodynamics' },
  { id: 'EE303', name: 'Digital Logic Design' },
];
