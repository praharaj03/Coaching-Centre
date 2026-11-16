import Link from 'next/link';
import Navbar from '@/Navbar';
import Footer from '@/Footer';
import Icon from '@/components/Icon';

export default function NotFound() {
  return <div className="public-site"><Navbar /><main id="main-content" className="site-container"><div className="page-intro py-24"><p className="eyebrow">404 · A SMALL DETOUR</p><h1>Let’s get you<br /><span>back on track.</span></h1><p>We couldn’t find this page. Your next chapter is still waiting—head home or explore our programmes to find your way.</p><div className="hero-actions mt-8"><Link href="/" className="button-primary">Back to home <Icon name="arrow" size={18} /></Link><Link href="/courses" className="button-secondary">Explore programmes <Icon name="arrow-up" size={18} /></Link></div></div></main><Footer /></div>;
}
