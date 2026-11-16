'use client';

import { useState, type FormEvent } from 'react';
import Icon from './Icon';
import { contactEmail, programmes } from '@/lib/programmes';

export default function EnquiryForm({ initialProgramme = '' }: { initialProgramme?: string }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [emailLink, setEmailLink] = useState(`mailto:${contactEmail}`);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = new FormData(event.currentTarget);
    const programme = programmes.find(item => item.id === form.get('programme'))?.title || 'Programme guidance';
    const subject = `Admission enquiry: ${programme}`;
    const message = `Class: ${form.get('class')}\nProgramme: ${programme}\nPhone: ${form.get('phone') || 'Not provided'}\n\n${form.get('message') || 'Please contact me with programme and admission details.'}`;
    setEmailLink(`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n${message}`)}`);
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/send-feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: form.get('name'), email: form.get('email'), subject, message, rating: 0 }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not send your enquiry. Please try again.');
      setSubmitted(true);
    } catch (error) { setError(error instanceof Error ? error.message : 'Could not send your enquiry. Please try again.'); }
    finally { setSubmitting(false); }
  }
  if (submitted) return <div className="panel success-card" role="status"><Icon name="check" size={40} /><h2>Your first step is taken.</h2><p>Your enquiry has been submitted to the centre. We look forward to discussing your learning goals.</p><a href="/courses" className="button-secondary">Explore programmes <Icon name="arrow" size={18} /></a></div>;
  return <section className="panel admission-form"><h2>Let’s get to know you.</h2><p>Tell us a little about your goals. We’ll take it from there.</p>
    {error && <div role="alert" className="error-message"><p>{error}</p><a href={emailLink} className="text-link">Send your enquiry by email <Icon name="arrow-up" size={15} /></a></div>}
    <form onSubmit={submit} aria-busy={submitting}><div className="form-grid">
      <label>Student name *<input name="name" autoComplete="name" required maxLength={100} placeholder="Your full name" className="form-control" /></label>
      <label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className="form-control" /></label>
      <label>Current class *<select name="class" required defaultValue="" className="form-control"><option value="" disabled>Select your class</option>{['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', '12th pass / repeater'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Programme of interest *<select name="programme" defaultValue={initialProgramme} required className="form-control"><option value="" disabled>Select a programme</option>{programmes.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}<option value="guidance">Help me choose</option></select></label>
      <label className="full-field">Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="A number to reach you on" className="form-control" /></label>
      <label className="full-field">Anything you’d like to ask?<textarea name="message" rows={4} maxLength={3000} placeholder="Tell us about your goals or ask a question…" className="form-control" /></label>
    </div><button type="submit" disabled={submitting} className="button-primary">{submitting ? 'Sending enquiry…' : 'Send admission enquiry'}<Icon name="arrow-up" size={18} /></button><p className="form-note">This sends an enquiry to the centre. Your admission is confirmed separately after discussing course details.</p></form>
  </section>;
}
