'use client';

import { useState } from 'react';
import { useRecords } from '@/contexts/RecordsContext';
import StaffPage from './StaffPage';
import Icon from './Icon';

export default function Directory({ kind, title }: { kind: 'students' | 'teachers'; title: string }) {
  const { students, teachers, isLoading, error } = useRecords();
  const [query, setQuery] = useState('');
  const [campus, setCampus] = useState('');
  const records = kind === 'students' ? students : teachers;
  const filtered = records.filter(record => (!campus || record.campus === campus) &&
    `${record.name} ${'class' in record ? record.class : record.subject}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <StaffPage title={title}>
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <label className="flex-1">Search {kind}
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name, class or subject" className="form-control mt-2" />
      </label>
      <label>Campus
        <select value={campus} onChange={event => setCampus(event.target.value)} className="form-control mt-2">
          <option value="">All campuses</option><option>Main Campus</option><option>Branch Campus</option>
        </select>
      </label>
    </div>
    <p role="status" className="mb-4 opacity-75">{filtered.length} of {records.length} {kind}</p>
    <div className="overflow-x-auto rounded-2xl glass-effect">
      <table className="w-full text-left">
        <caption className="sr-only">{title}</caption>
        <thead><tr className="border-b border-current/20">
          {['Name', kind === 'students' ? 'Class' : 'Subject', 'Phone', 'Campus', kind === 'students' ? 'Fee status' : 'Salary status'].map(heading => <th scope="col" key={heading} className="p-4">{heading}</th>)}
        </tr></thead>
        <tbody>{filtered.map(record => <tr key={record.id} className="border-b border-current/10">
          <th scope="row" className="p-4 font-medium">{record.name}</th>
          <td className="p-4">{'class' in record ? record.class : record.subject}</td>
          <td className="p-4 whitespace-nowrap">{('phone' in record ? record.phone : record.contact) || 'Not provided'}</td>
          <td className="p-4 whitespace-nowrap">{record.campus}</td>
          <td className="p-4"><span className={`status-badge ${('feePaid' in record ? record.feePaid : record.salaryPaid) ? 'is-paid' : 'is-unpaid'}`}>{('feePaid' in record ? record.feePaid : record.salaryPaid) ? 'Paid' : 'Unpaid'}</span></td>
        </tr>)}</tbody>
      </table>
      {!filtered.length && !isLoading && !error && <div className="empty-state"><Icon name={kind === 'students' ? 'users' : 'cap'} size={30} /><p>{records.length ? 'No matches. Try another search or campus.' : `No ${kind} yet. An administrator can add records from the admin dashboard.`}</p></div>}
    </div>
    <div className="grid sm:grid-cols-3 gap-4 mt-6">
      {['Main Campus', 'Branch Campus', 'Total'].map(label => <div key={label} className="glass-effect rounded-xl p-5">
        <h2 className="font-semibold">{label}</h2><p className="text-2xl mt-2">{label === 'Total' ? records.length : records.filter(record => record.campus === label).length}</p>
      </div>)}
    </div>
  </StaffPage>;
}
