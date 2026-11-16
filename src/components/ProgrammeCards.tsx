import Link from 'next/link';
import Icon from './Icon';
import { programmes } from '@/lib/programmes';

export default function ProgrammeCards() {
  return <div className="programme-grid">{programmes.map(programme => <article id={programme.id} key={programme.id} className={`programme-card tone-${programme.tone}`}>
    <div className="programme-top"><span className="programme-icon"><Icon name={programme.icon} size={27} /></span><span className="programme-number">{programme.number}</span></div>
    <p className="eyebrow">{programme.label}</p><h3>{programme.title}</h3><span className="grade-tag">{programme.grades}</span>
    <p className="programme-description">{programme.description}</p>
    <div className="subject-tags">{programme.subjects.map(subject => <span key={subject}>{subject}</span>)}</div>
    <Link href={`/admissions?programme=${programme.id}`} className="programme-link">Explore programme <Icon name="arrow-up" size={18} /></Link>
  </article>)}</div>;
}
