import Link from 'next/link';
import Icon from './Icon';

export default function Brand({ compact = false }: { compact?: boolean }) {
  return <Link href="/" className="brand" aria-label="Future Foundation home">
    <span className="brand-mark"><Icon name="book" size={24} /></span>
    <span>Future Foundation{!compact && <small>COACHING &amp; LEARNING</small>}</span>
  </Link>;
}
