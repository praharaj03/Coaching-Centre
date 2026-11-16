import Link from 'next/link';
import Brand from './components/Brand';
import Icon from './components/Icon';
import { centreAddress, contactEmail } from './lib/programmes';

export default function Footer() {
  return <footer className="site-footer"><div className="site-container">
    <div className="footer-grid"><div className="footer-brand"><Brand /><p>Strong foundations.<br />Extraordinary possibilities.</p><span>A little more clarity. A lot more confidence.</span></div>
      <div><h2>Explore</h2><Link href="/courses">Our programmes</Link><Link href="/#approach">How we teach</Link><Link href="/admissions">Admissions</Link><Link href="/contact">Contact the centre</Link></div>
      <div><h2>Quick links</h2><Link href="/login">Staff portal</Link><Link href="/home">Learning dashboard</Link><Link href="/feedback">Share feedback</Link><Link href="/admissions#faqs">Frequently asked questions</Link></div>
      <div className="footer-contact"><h2>Let’s talk about your future</h2><a href={`mailto:${contactEmail}`}><Icon name="mail" size={17} /><span>{contactEmail}</span></a><p><Icon name="pin" size={18} /><span>{centreAddress}</span></p><Link href="/contact" className="footer-contact-link">Visit &amp; enquire <Icon name="arrow-up" size={16} /></Link></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Future Foundation. All rights reserved.</p><p>Made for curious minds.</p><span>Built by Abhisek Praharaj</span></div>
  </div></footer>;
}
