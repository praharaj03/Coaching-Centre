import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/Navbar';
import Footer from '@/Footer';
import Icon from '@/components/Icon';
import { centreAddress, contactEmail } from '@/lib/programmes';

export const metadata: Metadata = { title: 'Contact | Future Foundation', description: 'Get in touch with Future Foundation to discuss programmes, admissions, and your learning goals.' };
export default function ContactPage() {
  return <div className="public-site"><Navbar /><main id="main-content" className="site-container"><div className="page-intro"><p className="eyebrow">GOOD CONVERSATIONS. GREAT BEGINNINGS.</p><h1>Your questions.<br /><span>Our full attention.</span></h1><p>Whether you’re exploring your options or ready to get started, we’re here to help you find your next step.</p></div>
    <div className="page-content"><div className="contact-layout"><section className="panel contact-information"><h2>Come say hello.</h2><div className="contact-row"><Icon name="pin" /><div><small>FIND US</small><p>{centreAddress}</p></div></div><div className="contact-row"><Icon name="mail" /><div><small>WRITE TO US</small><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div></div><div className="contact-row"><Icon name="clock" /><div><small>PLAN YOUR VISIT</small><p>Email us before visiting to confirm a suitable time and meet the right member of our team.</p></div></div><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(centreAddress)}`} target="_blank" rel="noopener noreferrer" className="text-link">Open location in maps <Icon name="arrow-up" size={17} /></a></section>
      <section className="enquiry-card panel"><p className="eyebrow">LET’S TALK ABOUT YOUR GOALS</p><h2>A little guidance can<br />make a big difference.</h2><p>Tell us what you’re working towards, and let’s explore how Future Foundation can help.</p><div className="enquiry-checklist">{['Choose a programme for your class', 'Ask about teaching and learning support', 'Discuss fees, timings, and availability', 'Understand the admission process'].map(text => <span key={text}><Icon name="check" size={17} />{text}</span>)}</div><Link href="/admissions" className="button-primary">Make an admission enquiry <Icon name="arrow-up" size={18} /></Link><a href={`mailto:${contactEmail}`} className="text-link mt-6">Get In Touch <Icon name="mail" size={16} /></a></section>
    </div><div className="workspace-callout mt-8"><Icon name="mail" /><div><strong>Already part of Future Foundation?</strong><p>Staff can access records through the portal. For questions or suggestions, share your feedback with the team.</p></div><Link href="/feedback" className="text-link">Share feedback <Icon name="arrow-up" size={17} /></Link></div></div>
  </main><Footer /></div>;
}
