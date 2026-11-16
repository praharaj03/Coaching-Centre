'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from './ProtectedRoute';
import RecordsStatus from './RecordsStatus';
import Brand from './Brand';
import Icon, { type IconName } from './Icon';

const navigation: { href: string; label: string; icon: IconName; admin?: boolean }[] = [
  { href: '/home', label: 'Overview', icon: 'grid' }, { href: '/students', label: 'Students', icon: 'users' },
  { href: '/teachers', label: 'Faculty', icon: 'cap' }, { href: '/academic-records', label: 'Attendance', icon: 'calendar' },
  { href: '/student-enrollment', label: 'Enrollment', icon: 'book' }, { href: '/payments', label: 'Fees & salaries', icon: 'wallet' },
  { href: '/admin-dashboard', label: 'Administration', icon: 'settings', admin: true },
];
const descriptions: Record<string, string> = {
  '/home': 'A little organisation. A lot more room for learning.',
  '/students': 'Your student community, organised across both campuses.',
  '/teachers': 'The people who make learning possible.',
  '/teachersdetails': 'Faculty information and recorded salary status in one place.',
  '/academic-records': 'A clear view of attendance, one student and one day at a time.',
  '/student-enrollment': 'Student enrollment details, ready when you need them.',
  '/payments': 'Keep track of recorded student fees and faculty salaries.',
  '/admin-dashboard': 'Manage your centre with clarity and confidence.',
  '/studentsdetails': 'The right information to support every student.',
};
export default function StaffPage({ title, children, adminOnly = false }: { title: string; children: React.ReactNode; adminOnly?: boolean }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => { setMenuOpen(false); menuButton.current?.focus(); };
  return <ProtectedRoute adminOnly={adminOnly}><div className="workspace" onKeyDown={event => { if (event.key === 'Escape') closeMenu(); }}>
    <a href="#main-content" className="skip-link">Skip to content</a>
    {menuOpen && <button aria-label="Close workspace navigation" className="sidebar-scrim" onClick={closeMenu} />}
    <aside id="workspace-sidebar" className={`workspace-sidebar ${menuOpen ? 'is-open' : ''}`}>
      <Brand /><p className="workspace-label">YOUR WORKSPACE</p>
      <nav className="workspace-navigation" aria-label="Workspace navigation">{navigation.filter(item => !item.admin || user?.role === 'admin').map(item => <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} aria-current={pathname === item.href ? 'page' : undefined}><Icon name={item.icon} size={18} />{item.label}</Link>)}</nav>
      <div className="workspace-sidebar-bottom"><Link href="/"><Icon name="arrow-up" size={17} />Back to website</Link><Link href="/contact"><Icon name="mail" size={17} />Contact & support</Link><button onClick={() => void logout()}><Icon name="logout" size={17} />Logout</button></div>
    </aside>
    <div className="workspace-body"><header className="workspace-topbar"><div className="workspace-breadcrumb"><button ref={menuButton} onClick={() => setMenuOpen(previous => !previous)} className="workspace-menu-button" aria-label={menuOpen ? 'Close workspace menu' : 'Open workspace menu'} aria-expanded={menuOpen} aria-controls="workspace-sidebar"><Icon name="menu" size={19} /></button><span>Future Foundation</span><span>/</span><strong>{pathname === '/home' ? 'Overview' : title}</strong></div><div className="workspace-profile"><span className="workspace-avatar">{user?.role === 'admin' ? 'AD' : 'FA'}</span><div><strong>{user?.role === 'admin' ? 'Administrator' : 'Faculty member'}</strong><small>Staff workspace</small></div></div></header>
      <main id="main-content" className="workspace-main"><div className="workspace-title"><div><p className="eyebrow">FUTURE FOUNDATION · STAFF WORKSPACE</p><h1>{title}</h1><p>{descriptions[pathname] || 'Everything you need for a well-organised learning experience.'}</p></div><span className="workspace-title-date"><Icon name="calendar" size={16} className="inline mr-2" />Learning, thoughtfully managed.</span></div><RecordsStatus />{children}</main>
      <footer className="workspace-footer"><span>Future Foundation · Coaching &amp; learning</span><span>Strong foundations. Extraordinary possibilities.</span></footer>
    </div>
  </div></ProtectedRoute>;
}
