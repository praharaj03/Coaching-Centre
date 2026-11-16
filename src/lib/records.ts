export type Campus = 'Main Campus' | 'Branch Campus';
export interface Student {
  id: string; name: string; class: string; phone: string; campus: Campus;
  feePaid: boolean; attendance: Record<string, boolean>;
}
export interface Teacher {
  id: string; name: string; subject: string; contact: string; campus: Campus; salaryPaid: boolean;
}
export interface CentreRecords { students: Student[]; teachers: Teacher[]; revision: number }
export const emptyRecords: CentreRecords = { students: [], teachers: [], revision: 0 };

export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function monthlyAttendance(student: Student, year: number, month: number) {
  return Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, index) => {
    const day = index + 1;
    return { day, present: student.attendance[`${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`] };
  });
}

export function attendancePercent(student: Student) {
  const recorded = Object.values(student.attendance);
  return recorded.length ? Math.round(recorded.filter(Boolean).length / recorded.length * 100) : null;
}
