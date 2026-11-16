import { HttpError } from './http';
import type { Campus, CentreRecords } from './records';

export type RecordAction =
  | { type: 'add-student'; name: string; className: string; phone: string; campus: Campus }
  | { type: 'add-teacher'; name: string; subject: string; contact: string; campus: Campus }
  | { type: 'delete-student'; id: string }
  | { type: 'delete-teacher'; id: string }
  | { type: 'student-fee'; id: string; paid: boolean }
  | { type: 'teacher-salary'; id: string; paid: boolean }
  | { type: 'attendance'; id: string; date: string; present: boolean };

function text(value: unknown, label: string, max = 100, optional = false) {
  if (typeof value !== 'string' || value.trim().length > max || (!optional && !value.trim())) throw new HttpError(400, `Enter a valid ${label}.`);
  return value.trim();
}

export function parseAction(value: unknown): RecordAction {
  if (!value || typeof value !== 'object' || !('type' in value)) throw new HttpError(400, 'Choose a valid action.');
  const action = value as Record<string, unknown>;
  if (action.type === 'add-student' || action.type === 'add-teacher') {
    if (action.campus !== 'Main Campus' && action.campus !== 'Branch Campus') throw new HttpError(400, 'Choose a campus.');
    const name = text(action.name, 'name');
    return action.type === 'add-student'
      ? { type: action.type, name, campus: action.campus, className: text(action.className, 'class', 60), phone: text(action.phone, 'phone number', 40, true) }
      : { type: action.type, name, campus: action.campus, subject: text(action.subject, 'subject', 60), contact: text(action.contact, 'contact number', 40, true) };
  }
  const id = text(action.id, 'record ID', 100);
  if (action.type === 'delete-student' || action.type === 'delete-teacher') return { type: action.type, id };
  if ((action.type === 'student-fee' || action.type === 'teacher-salary') && typeof action.paid === 'boolean') return { type: action.type, id, paid: action.paid };
  if (action.type === 'attendance' && typeof action.present === 'boolean' && typeof action.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(action.date)) {
    const date = new Date(`${action.date}T00:00:00Z`);
    if (!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === action.date) return { type: action.type, id, date: action.date, present: action.present };
  }
  throw new HttpError(400, 'Choose a valid action.');
}

export function applyAction(records: CentreRecords, action: RecordAction, newId: string): CentreRecords {
  const next = structuredClone({ students: records.students, teachers: records.teachers, revision: records.revision });
  next.revision++;
  if (action.type === 'add-student') {
    if (next.students.length >= 1000) throw new HttpError(400, 'The student limit has been reached.');
    next.students.push({ id: newId, name: action.name, class: action.className, phone: action.phone, campus: action.campus, feePaid: false, attendance: {} });
  } else if (action.type === 'add-teacher') {
    if (next.teachers.length >= 1000) throw new HttpError(400, 'The teacher limit has been reached.');
    next.teachers.push({ id: newId, name: action.name, subject: action.subject, contact: action.contact, campus: action.campus, salaryPaid: false });
  } else if (action.type === 'teacher-salary' || action.type === 'delete-teacher') {
    const teacher = next.teachers.find(teacher => teacher.id === action.id);
    if (!teacher) throw new HttpError(404, 'This teacher no longer exists. Refresh and try again.');
    if (action.type === 'delete-teacher') next.teachers = next.teachers.filter(teacher => teacher.id !== action.id);
    else teacher.salaryPaid = action.paid;
  } else {
    const student = next.students.find(student => student.id === action.id);
    if (!student) throw new HttpError(404, 'This student no longer exists. Refresh and try again.');
    if (action.type === 'delete-student') next.students = next.students.filter(student => student.id !== action.id);
    else if (action.type === 'student-fee') student.feePaid = action.paid;
    else student.attendance[action.date] = action.present;
  }
  return next;
}
