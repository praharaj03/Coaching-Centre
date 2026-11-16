'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import Brand from './components/Brand';
import Icon from './components/Icon';

const links = [['/', 'Home'], ['/courses', 'Programmes'], ['/#approach', 'Our approach'], ['/admissions', 'Admissions'], ['/contact', 'Contact']];
export default function Navbar() {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = links.map(([href, label]) => <Link key={href} href={href} onClick={() => setIsMenuOpen(false)} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>);
  return <header className="site-header">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <nav aria-label="Main navigation" className="site-container nav-inner" onKeyDown={event => { if (event.key === 'Escape') { setIsMenuOpen(false); menuButton.current?.focus(); } }}>
      <Brand /><div className="desktop-navigation">{navigation}</div>
      <Link href={isAuthenticated ? '/home' : '/login'} className="portal-link">{isAuthenticated ? 'My dashboard' : 'Staff portal'}<Icon name="arrow-up" size={16} /></Link>
      <button ref={menuButton} type="button" aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen(previous => !previous)} className="mobile-menu-button"><Icon name={isMenuOpen ? 'close' : 'menu'} /></button>
      <div id="mobile-navigation" hidden={!isMenuOpen} className="mobile-navigation">{navigation}<Link href={isAuthenticated ? '/home' : '/login'} onClick={() => setIsMenuOpen(false)}>{isAuthenticated ? 'My dashboard' : 'Staff portal'} <Icon name="arrow-up" size={16} /></Link></div>
    </nav>
  </header>;
}
