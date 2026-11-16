import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyAction, parseAction } from '../src/lib/record-actions';
import { attendancePercent, dateKey, emptyRecords, monthlyAttendance } from '../src/lib/records';

function enrolled() {
  return applyAction(emptyRecords, parseAction({ type: 'add-student', name: '  Ada  ', className: 'Class 10', phone: '', campus: 'Main Campus' }), 'student-1');
}

test('adding, deleting all records, then adding again keeps valid unique IDs', () => {
  const first = enrolled();
  assert.equal(first.students[0].name, 'Ada');
  assert.equal(emptyRecords.students.length, 0);
  const removed = applyAction(first, { type: 'delete-student', id: 'student-1' }, 'unused');
  assert.equal(removed.students.length, 0);
  const added = applyAction(removed, { type: 'add-student', name: 'Grace', className: 'Class 11', phone: '', campus: 'Branch Campus' }, 'student-2');
  assert.equal(added.students[0].id, 'student-2');
  assert.equal(added.revision, 3);
});

test('attendance preserves previous dates and percentages exclude unrecorded days', () => {
  const first = enrolled();
  assert.equal(attendancePercent(first.students[0]), null);
  const present = applyAction(first, { type: 'attendance', id: 'student-1', date: '2024-02-01', present: true }, 'unused');
  const absent = applyAction(present, { type: 'attendance', id: 'student-1', date: '2024-02-02', present: false }, 'unused');
  const month = monthlyAttendance(absent.students[0], 2024, 1);
  assert.equal(month.length, 29);
  assert.equal(month[0].present, true);
  assert.equal(month[1].present, false);
  assert.equal(month[2].present, undefined);
  assert.equal(attendancePercent(absent.students[0]), 50);
  assert.deepEqual(first.students[0].attendance, {});
  assert.equal(monthlyAttendance(absent.students[0], 2025, 1).length, 28);
});

test('fees and salary updates preserve attendance and other records', () => {
  const students = enrolled();
  const teachers = applyAction(students, { type: 'add-teacher', name: 'Teacher', subject: 'Maths', contact: '', campus: 'Main Campus' }, 'teacher-1');
  const paid = applyAction(teachers, { type: 'student-fee', id: 'student-1', paid: true }, 'unused');
  const salary = applyAction(paid, { type: 'teacher-salary', id: 'teacher-1', paid: true }, 'unused');
  assert.equal(salary.students[0].feePaid, true);
  assert.equal(salary.teachers[0].salaryPaid, true);
  assert.equal(teachers.students[0].feePaid, false);
  assert.throws(() => applyAction(salary, { type: 'delete-teacher', id: 'missing' }, 'unused'), /no longer exists/);
});

test('record validation rejects whitespace-only fields, invalid dates and incorrect types', () => {
  const invalid = [null, {}, { type: 'delete-student', id: '' },
    { type: 'add-student', name: '  ', className: '10', phone: '', campus: 'Main Campus' },
    { type: 'add-student', name: 'Student', className: '10', phone: '', campus: 'Unknown' },
    { type: 'student-fee', id: '1', paid: 'true' },
    { type: 'attendance', id: '1', date: '2025-02-29', present: true },
    { type: 'attendance', id: '1', date: '2026-13-01', present: true }];
  for (const action of invalid) assert.throws(() => parseAction(action));
  assert.equal(dateKey(new Date(2026, 0, 2, 0, 30)), '2026-01-02');
});
