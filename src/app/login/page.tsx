'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Brand from '@/components/Brand';
import Icon from '@/components/Icon';
import { contactEmail } from '@/lib/programmes';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setError(''); setIsSubmitting(true);
    try { await login(email.trim(), password); router.replace('/home'); router.refresh(); }
    catch (error) { setError(error instanceof Error ? error.message : 'Login failed. Please try again.'); }
    finally { setIsSubmitting(false); }
  }
  return <main id="main-content" className="auth-layout"><section className="auth-story"><div><Brand /></div><div><p className="eyebrow">THE PEOPLE BEHIND THE PROGRESS</p><h2>Great learning<br />starts with<br /><span>great support.</span></h2><p>Your workspace for the everyday details that help your students do extraordinary things.</p><div className="hero-note"><span className="mini-icon"><Icon name="check" size={14} /></span>One centre. One connected community.</div></div><span className="auth-story-footer">FUTURE FOUNDATION · COACHING &amp; LEARNING</span></section>
    <section className="auth-form-side"><div className="auth-form"><Link href="/" className="auth-back">← Back to the website</Link><p className="eyebrow">STAFF PORTAL</p><h1>Welcome back.</h1><p>Sign in to manage your centre and keep learning moving forward.</p>{error && <div role="alert" className="error-message">{error}</div>}
      <form onSubmit={handleLogin} aria-busy={isSubmitting}><label htmlFor="login-email">Email<input id="login-email" type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} required className="form-control" placeholder="you@example.com" /></label><label htmlFor="login-password">Password<input id="login-password" type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required className="form-control" placeholder="Enter your password" /></label><button type="submit" disabled={isSubmitting} className="button-primary">{isSubmitting ? 'Signing in…' : 'Login'}<Icon name="arrow" size={18} /></button></form>
      <div className="auth-help">For authorised staff and administrators.<br />Need help accessing your account? <a href={`mailto:${contactEmail}`}>Contact the centre</a>.</div>
    </div></section>
  </main>;
}
