import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/Navbar';
import Footer from '@/Footer';
import ProgrammeCards from '@/components/ProgrammeCards';
import Icon from '@/components/Icon';

export const metadata: Metadata = { title: 'Programmes | Future Foundation', description: 'Explore Foundation, JEE, and NEET preparation pathways at Future Foundation.' };
export default function CoursesPage() {
  return <div className="public-site"><Navbar /><main id="main-content" className="site-container">
    <div className="page-intro"><p className="eyebrow">A PATHWAY FOR YOUR AMBITION</p><h1>Build your foundation.<br /><span>Choose your direction.</span></h1><p>From stronger school concepts to focused entrance preparation, take the next step with a programme that matches your stage and your goals.</p></div>
    <div className="page-content"><ProgrammeCards />
      <section className="section-space"><div className="section-heading"><div><p className="eyebrow">MORE THAN A COURSE</p><h2>A thoughtful way<br />to learn and improve.</h2></div><p className="section-description">Talk to the centre about how teaching, practice, and assessment come together for your chosen programme.</p></div>
        <div className="journey-grid">{[['01', 'Concept clarity', 'Start with the fundamentals and connect each new topic to what you already understand.'], ['02', 'Guided practice', 'Build confidence by working through problems, asking questions, and revisiting difficult ideas.'], ['03', 'Purposeful revision', 'Identify gaps, review important topics, and develop a study routine that works for you.']].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <div className="campus-banner"><div><p className="eyebrow">LET’S FIND THE RIGHT FIT</p><h2>Not sure where to begin?</h2><p>Share your class and goals. Ask us about programme details,<br />batch availability, fees, and the next steps.</p></div><Link href="/admissions" className="button-primary">Discuss your options <Icon name="arrow-up" size={18} /></Link></div>
    </div>
  </main><Footer /></div>;
}
