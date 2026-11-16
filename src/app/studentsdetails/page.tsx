import Link from 'next/link';
import StaffPage from '@/components/StaffPage';
import Icon, { type IconName } from '@/components/Icon';

const links: { href: string; title: string; description: string; icon: IconName }[] = [
  { href: '/student-enrollment', title: 'Student Enrollment', description: 'Find student information, class details, and campus records.', icon: 'users' },
  { href: '/academic-records', title: 'Academic Records', description: 'Explore dated attendance and recorded attendance percentages.', icon: 'calendar' },
  { href: '/payments', title: 'Fee & Salary Status', description: 'Review recorded student fees and teacher salaries.', icon: 'wallet' },
];
export default function StudentsDetailsPage() { return <StaffPage title="Student services"><div className="quick-links">{links.map(link => <Link href={link.href} key={link.href} className="panel"><Icon name={link.icon} size={24} /><strong>{link.title}</strong><span>{link.description}</span></Link>)}</div></StaffPage>; }
