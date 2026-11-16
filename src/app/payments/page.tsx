'use client';

import Link from 'next/link';
import StaffPage from '@/components/StaffPage';
import { useRecords } from '@/contexts/RecordsContext';
import { useAuth } from '@/contexts/AuthContext';

export default function PaymentsPage() {
  const { students, teachers } = useRecords();
  const { user } = useAuth();
  return <StaffPage title="Fee & Salary Status">
    <p className="mb-6 opacity-75">Track recorded fee and salary statuses. These records are updated by an administrator after payment is confirmed.</p>
    <div className="grid sm:grid-cols-2 gap-6">
      {[{ title: 'Student fees', records: students.map(student => ({ ...student, paid: student.feePaid })) }, { title: 'Teacher salaries', records: teachers.map(teacher => ({ ...teacher, paid: teacher.salaryPaid })) }].map(group => <section key={group.title} className="glass-effect rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-2">{group.title}</h2>
        <p className="mb-4 opacity-75">{group.records.filter(record => record.paid).length} paid · {group.records.filter(record => !record.paid).length} unpaid</p>
        <ul className="space-y-3">{group.records.map(record => <li key={record.id} className="flex gap-4 justify-between border-b border-current/10 py-3"><span>{record.name}</span><span className={`status-badge ${record.paid ? 'is-paid' : 'is-unpaid'}`}>{record.paid ? 'Paid' : 'Unpaid'}</span></li>)}</ul>
        {!group.records.length && <p>No records yet.</p>}
      </section>)}
    </div>
    {user?.role === 'admin' && <Link href="/admin-dashboard" className="inline-block mt-6 action-button">Update payment status</Link>}
  </StaffPage>;
}
