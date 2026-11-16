'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Navbar from '@/Navbar';
import Footer from '@/Footer';
import Icon from '@/components/Icon';
import { contactEmail } from '@/lib/programmes';

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setError('');
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/send-feedback', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, rating }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Feedback could not be sent.');
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not send feedback. Please try again.');
    } finally { setIsSubmitting(false); }
  };

  return <div className="public-site">
    <Navbar />
    <main id="main-content" className="site-container">
      <div className="page-intro"><p className="eyebrow">WE GROW BY LISTENING</p><h1>Your experience.<br /><span>Your voice.</span></h1><p>Good learning is a conversation. Share what’s working, what could be better, and what you’d like us to know.</p></div>
      <div className="page-content feedback-layout"><aside className="feedback-aside"><p className="eyebrow">A BETTER EXPERIENCE, TOGETHER</p><h2>A little feedback.<br />A meaningful difference.</h2><p>Whether you’re a student, parent, or member of the team, your perspective helps us keep improving.</p><div className="contact-row"><Icon name="mail" /><div><small>PREFER TO WRITE DIRECTLY?</small><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div></div></aside>
      <div className="panel feedback-form-card">
        {submitted ? <div role="status" className="success-card"><Icon name="check" size={35} />
          <h1>Thank you!</h1>
          <p className="section-description">Your feedback has been submitted. Thank you for helping us improve.</p>
          <Link href="/" className="button-primary">Back to home <Icon name="arrow" size={17} /></Link>
        </div> : <>
          <h2 className="text-2xl tracking-tight mb-7">Share your feedback</h2>
          {error && <div role="alert" className="error-message"><p>{error}</p><a className="text-link" href={`mailto:${contactEmail}`}>Contact us by email</a></div>}
          <form onSubmit={handleSubmit} className="space-y-6" aria-busy={isSubmitting}>
            <div className="grid sm:grid-cols-2 gap-4">
              <label>Name *<input name="name" autoComplete="name" required maxLength={100} className="form-control mt-2" /></label>
              <label>Email *<input name="email" type="email" autoComplete="email" required maxLength={254} className="form-control mt-2" /></label>
            </div>
            <fieldset><legend className="mb-2">Rate our website (optional)</legend>
              <div className="flex items-center flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map(star => <button key={star} type="button" aria-label={`${star} out of 5 stars`} aria-pressed={rating === star} onClick={() => setRating(star)} className={`text-3xl p-1 ${star <= rating ? 'text-yellow-500' : 'text-gray-500'}`}>★</button>)}
                <span className="text-xs text-[#8fa18f]">{rating ? `${rating}/5` : 'Not rated'}</span>
                {rating > 0 && <button type="button" onClick={() => setRating(0)} className="text-sm underline">Clear rating</button>}
              </div>
            </fieldset>
            <label className="block">Subject *<input name="subject" required maxLength={150} className="form-control mt-2" /></label>
            <label className="block">Message *<textarea name="message" required maxLength={5000} rows={6} className="form-control mt-2" /></label>
            <button type="submit" disabled={isSubmitting} className="button-primary w-full">{isSubmitting ? 'Sending…' : 'Submit Feedback'}<Icon name="arrow-up" size={17} /></button>
          </form>
        </>}
      </div>
      </div>
    </main>
    <Footer />
  </div>;
}
