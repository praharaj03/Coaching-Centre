'use client';

import { useState, type FormEvent } from 'react';
import StaffPage from '@/components/StaffPage';
import { useRecords } from '@/contexts/RecordsContext';
import { dateKey, type Campus } from '@/lib/records';
import Icon from '@/components/Icon';

const tabs = [
  ['attendance', 'Attendance'], ['student-fees', 'Student Fees'], ['teacher-salary', 'Teacher Salary'],
  ['manage-students', 'Manage Students'], ['manage-teachers', 'Manage Teachers'],
] as const;
type Tab = typeof tabs[number][0];

export default function AdminDashboard() {
  const { students, teachers, mutate, isLoading, isSaving } = useRecords();
  const [activeTab, setActiveTab] = useState<Tab>('attendance');
  const [selectedDate, setSelectedDate] = useState(dateKey());
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const disabled = isSaving || isLoading;
  const filteredStudents = students.filter(student => `${student.name} ${student.class}`.toLowerCase().includes(query.toLowerCase()));
  const filteredTeachers = teachers.filter(teacher => `${teacher.name} ${teacher.subject}`.toLowerCase().includes(query.toLowerCase()));
  const managingStudents = activeTab === 'manage-students';
  const managing = managingStudents || activeTab === 'manage-teachers';

  const addRecord = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '');
    const campus = data.get('campus') as Campus;
    const contact = String(data.get('contact') || '');
    const detail = String(data.get('detail') || '');
    const saved = await mutate(managingStudents
      ? { type: 'add-student', name, campus, phone: contact, className: detail }
      : { type: 'add-teacher', name, campus, contact, subject: detail });
    if (saved) { form.reset(); setNotice(`${name.trim()} added.`); }
  };

  return <StaffPage title="Admin Dashboard" adminOnly>
    <div className="grid sm:grid-cols-3 gap-4 mb-8">
      {[['Students', students.length], ['Teachers', teachers.length], ['Unpaid student fees', students.filter(student => !student.feePaid).length]].map(([label, count]) =>
        <div className="panel overview-stat" key={label}><div className="stat-top"><span>{label}</span><Icon name={label === 'Students' ? 'users' : label === 'Teachers' ? 'cap' : 'wallet'} size={20} /></div><strong>{count}</strong><span>{label === 'Unpaid student fees' ? 'Records needing a follow-up' : 'Across both campuses'}</span></div>)}
    </div>
    <div role="tablist" aria-label="Administration" className="flex flex-wrap gap-2 mb-6">
      {tabs.map(([id, label], index) => <button key={id} id={`tab-${id}`} role="tab" tabIndex={activeTab === id ? 0 : -1} aria-selected={activeTab === id} aria-controls="admin-panel" onClick={() => { setActiveTab(id); setQuery(''); setNotice(''); }} onKeyDown={event => {
        const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index - 1 + tabs.length) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
        if (next === null) return;
        event.preventDefault(); setActiveTab(tabs[next][0]); setQuery(''); setNotice(''); document.getElementById(`tab-${tabs[next][0]}`)?.focus();
      }}>{label}</button>)}
    </div>
    <section id="admin-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
      <h2 className="text-xl font-semibold mb-5">{tabs.find(([id]) => id === activeTab)?.[1]}</h2>
      {activeTab === 'attendance' && <label className="block max-w-xs mb-6">Attendance date
        <input type="date" required value={selectedDate} max={dateKey()} onChange={event => setSelectedDate(event.target.value)} className="form-control mt-2" />
      </label>}
      {managing && <form key={activeTab} onSubmit={addRecord} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 rounded-xl glass-effect p-5 mb-6">
        <label>Name<input name="name" required maxLength={100} className="form-control mt-2" /></label>
        <label>{managingStudents ? 'Class' : 'Subject'}<input name="detail" required maxLength={60} className="form-control mt-2" /></label>
        <label>Phone (optional)<input name="contact" type="tel" maxLength={40} className="form-control mt-2" /></label>
        <label>Campus<select name="campus" className="form-control mt-2"><option>Main Campus</option><option>Branch Campus</option></select></label>
        <button disabled={disabled} type="submit" className="self-end button-primary">{isSaving ? 'Saving…' : `Add ${managingStudents ? 'Student' : 'Teacher'}`}<Icon name="arrow" size={16} /></button>
      </form>}
      <p role="status" className="mb-4 text-green-500">{notice}</p>
      <label className="block mb-6">Search records<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name, class or subject" className="form-control mt-2" /></label>
      <div className="space-y-3">
        {(activeTab === 'teacher-salary' || activeTab === 'manage-teachers') ? filteredTeachers.map(teacher =>
          <div key={teacher.id} className="flex flex-wrap gap-4 justify-between items-center p-5 rounded-xl glass-effect">
            <div><h3 className="font-semibold">{teacher.name}</h3><p className="text-sm opacity-75">{teacher.subject} · {teacher.campus}</p></div>
            {activeTab === 'manage-teachers' ? <button disabled={disabled} className="action-danger" onClick={async () => {
              if (window.confirm(`Delete ${teacher.name}? This removes their record.`) && await mutate({ type: 'delete-teacher', id: teacher.id })) setNotice('Teacher deleted.');
            }}>Delete</button> : <button disabled={disabled} className="action-button" aria-pressed={teacher.salaryPaid} onClick={() => void mutate({ type: 'teacher-salary', id: teacher.id, paid: !teacher.salaryPaid })}>{teacher.salaryPaid ? 'Paid · Mark unpaid' : 'Unpaid · Mark paid'}</button>}
          </div>) : filteredStudents.map(student => {
          const present = student.attendance[selectedDate];
          return <div key={student.id} className="flex flex-wrap gap-4 justify-between items-center p-5 rounded-xl glass-effect">
            <div><h3 className="font-semibold">{student.name}</h3><p className="text-sm opacity-75">{student.class} · {student.campus}</p></div>
            {activeTab === 'attendance' ? <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm mr-2">{present === undefined ? 'Not recorded' : present ? 'Present' : 'Absent'}</span>
              <button disabled={disabled || !selectedDate} aria-pressed={present === true} className="action-button" onClick={() => void mutate({ type: 'attendance', id: student.id, date: selectedDate, present: true })}>Present</button>
              <button disabled={disabled || !selectedDate} aria-pressed={present === false} className="action-button" onClick={() => void mutate({ type: 'attendance', id: student.id, date: selectedDate, present: false })}>Absent</button>
            </div> : activeTab === 'student-fees' ? <button disabled={disabled} className="action-button" aria-pressed={student.feePaid} onClick={() => void mutate({ type: 'student-fee', id: student.id, paid: !student.feePaid })}>{student.feePaid ? 'Paid · Mark unpaid' : 'Unpaid · Mark paid'}</button> :
              <button disabled={disabled} className="action-danger" onClick={async () => {
                if (window.confirm(`Delete ${student.name}? This also removes their attendance history.`) && await mutate({ type: 'delete-student', id: student.id })) setNotice('Student deleted.');
              }}>Delete</button>}
          </div>;
        })}
        {!isLoading && !(activeTab === 'teacher-salary' || activeTab === 'manage-teachers' ? filteredTeachers.length : filteredStudents.length) && <p className="p-6 glass-effect rounded-xl">No records found. Add a student or teacher using the management tabs.</p>}
      </div>
    </section>
  </StaffPage>;
}
