'use client';

import Link from 'next/link';
import StaffPage from '@/components/StaffPage';
import Icon, { type IconName } from '@/components/Icon';
import { useAuth } from '@/contexts/AuthContext';
import { useRecords } from '@/contexts/RecordsContext';
import { dateKey } from '@/lib/records';

const shortcuts: { href: string; title: string; text: string; icon: IconName }[] = [
  { href: '/students', title: 'Student directory', text: 'Find student and campus details', icon: 'users' },
  { href: '/academic-records', title: 'Attendance records', text: 'See progress, one day at a time', icon: 'calendar' },
  { href: '/teachers', title: 'Faculty directory', text: 'Stay connected with your teaching team', icon: 'cap' },
  { href: '/payments', title: 'Fees & salaries', text: 'Review recorded payment status', icon: 'wallet' },
];
export default function HomePage() {
  const { user } = useAuth();
  const { students, teachers } = useRecords();
  const today = dateKey();
  const stats: { title: string; count: number; text: string; icon: IconName }[] = [
    { title: 'Total students', count: students.length, text: 'Across both campuses', icon: 'users' },
    { title: 'Teaching faculty', count: teachers.length, text: 'Your teaching community', icon: 'cap' },
    { title: 'Present today', count: students.filter(student => student.attendance[today] === true).length, text: 'Based on recorded attendance', icon: 'calendar' },
    { title: 'Fees to follow up', count: students.filter(student => !student.feePaid).length, text: 'Students marked unpaid', icon: 'wallet' },
  ];
  return <StaffPage title="Welcome to your workspace.">
    <div className="overview-stats">{stats.map(stat => <section key={stat.title} className="panel overview-stat"><div className="stat-top"><span>{stat.title}</span><Icon name={stat.icon} size={20} /></div><strong>{stat.count}</strong><span>{stat.text}</span></section>)}</div>
    <div className="overview-grid"><section className="panel overview-panel"><div className="workspace-section-head"><h2>Where would you like to go?</h2><span>QUICK ACCESS</span></div><div className="quick-links">{shortcuts.map(link => <Link href={link.href} key={link.href}><Icon name={link.icon} size={22} /><strong>{link.title}</strong><span>{link.text}</span></Link>)}</div></section>
      <section className="panel overview-panel"><div className="workspace-section-head"><h2>A little focus for today.</h2><Icon name="spark" size={18} className="text-[#d5f58a]" /></div><ul className="overview-checklist"><li><Icon name="check" size={17} /><div><strong>Keep attendance up to date</strong><p>{students.filter(student => student.attendance[today] === undefined).length} students have no attendance recorded today.</p></div></li><li><Icon name="book" size={17} /><div><strong>Know your learning community</strong><p>Find class, contact, and campus information in the student directory.</p></div></li><li><Icon name="wallet" size={17} /><div><strong>Stay on top of fee records</strong><p>Review fee status and follow up on any records that need attention.</p></div></li></ul>{user?.role === 'admin' ? <Link href="/admin-dashboard" className="button-primary">Admin Dashboard <Icon name="arrow-up" size={17} /></Link> : <Link href="/academic-records" className="button-secondary">View attendance <Icon name="arrow-up" size={17} /></Link>}</section>
    </div>
    <div className="workspace-callout"><Icon name="pin" size={22} /><div><strong>Two campuses. One learning community.</strong><p>Main Campus · {students.filter(student => student.campus === 'Main Campus').length} students &nbsp; / &nbsp; Branch Campus · {students.filter(student => student.campus === 'Branch Campus').length} students</p></div><Link href="/student-enrollment" className="text-link">View enrollment <Icon name="arrow-up" size={16} /></Link></div>
  </StaffPage>;
}
