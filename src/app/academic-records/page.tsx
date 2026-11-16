'use client';

import { useState } from 'react';
import StaffPage from '@/components/StaffPage';
import { useRecords } from '@/contexts/RecordsContext';
import { attendancePercent, monthlyAttendance } from '@/lib/records';

export default function AcademicRecordsPage() {
  const { students } = useRecords();
  const [studentId, setStudentId] = useState('');
  const [month, setMonth] = useState(() => `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`);
  const student = students.find(student => student.id === studentId) ?? students[0];
  const [year, monthNumber] = month.split('-').map(Number);
  const days = student && year >= 1900 && year <= 2100 && monthNumber >= 1 && monthNumber <= 12 ? monthlyAttendance(student, year, monthNumber - 1) : [];
  const recorded = days.filter(day => day.present !== undefined);
  const present = recorded.filter(day => day.present).length;

  return <StaffPage title="Academic Records">
    <div className="grid sm:grid-cols-2 gap-4 mb-6">
      <label>Student<select value={student?.id ?? ''} onChange={event => setStudentId(event.target.value)} className="form-control mt-2">
        {!students.length && <option value="">No students yet</option>}{students.map(student => <option key={student.id} value={student.id}>{student.name} · {student.class}</option>)}
      </select></label>
      <label>Month<input type="month" min="1900-01" max="2100-12" value={month} onChange={event => setMonth(event.target.value)} className="form-control mt-2" /></label>
    </div>
    {student ? <section className="glass-effect attendance-calendar p-4 sm:p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-2">{student.name} · {month}</h2>
      <p className="mb-2">{recorded.length ? `${present} present, ${recorded.length - present} absent · ${Math.round(present / recorded.length * 100)}% attendance` : 'No attendance recorded for this month.'}</p>
      <p className="mb-6 text-sm opacity-75">Overall: {attendancePercent(student) === null ? 'No records yet' : `${attendancePercent(student)}%`} · Only recorded days count toward attendance.</p>
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day} className="text-center text-xs sm:text-sm p-2 font-semibold">{day}</div>)}
        {days.length > 0 && Array.from({ length: new Date(year, monthNumber - 1, 1).getDay() }, (_, index) => <div key={`offset-${index}`} aria-hidden="true" />)}
        {days.map(day => <div key={day.day} aria-label={`${month}-${day.day}: ${day.present === undefined ? 'Not recorded' : day.present ? 'Present' : 'Absent'}`}
          className={`attendance-day text-center rounded-lg py-3 border ${day.present === undefined ? 'not-recorded' : day.present ? 'is-present' : 'is-absent'}`}>
          <span>{day.day}</span><span className="block text-xs">{day.present === undefined ? '–' : day.present ? 'P' : 'A'}</span>
        </div>)}
      </div>
      <p className="mt-5 text-sm opacity-75">P = Present · A = Absent · – = Not recorded</p>
    </section> : <p className="glass-effect rounded-xl p-6">No students yet. Add students in the admin dashboard to start recording attendance.</p>}
  </StaffPage>;
}
