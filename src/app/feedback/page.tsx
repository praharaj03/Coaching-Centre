'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import emailjs from '@emailjs/browser';

export default function FeedbackPage() {
  const { isDark } = useTheme();
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`Website Feedback: ${formData.subject}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Rating: ${rating}/5 stars ${'⭐'.repeat(rating)}\n` +
      `Subject: ${formData.subject}\n\n` +
      `Message:\n${formData.message}\n\n` +
      `---\nSent from Future Foundation Website`
    );
    
    window.location.href = `mailto:abhisekpraharaj246@gmail.com?subject=${subject}&body=${body}`;
    
    // Show thank you after a delay to allow email client to open
    setTimeout(() => {
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center p-8 rounded-3xl glass-effect max-w-md">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Thank You!</h2>
            <p className="mb-6 opacity-80">Your feedback has been sent to abhisekpraharaj246@gmail.com</p>
            <button onClick={() => router.push('/')} className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover-lift">
              Back to Home
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-12">
        <button onClick={() => router.back()} className="mb-6 cool-back-btn">
          <span className="bending-arrow">↩</span>
          Back
        </button>
        
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Share Your Feedback</h1>
        
        <div className="max-w-2xl mx-auto">
          <div className="p-8 rounded-3xl glass-effect">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name *</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-4 rounded-xl glass-effect outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-4 rounded-xl glass-effect outline-none" placeholder="your.email@example.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Rate Our Website</label>
                <div className="flex space-x-2">
                  {[1,2,3,4,5].map((star) => (
                    <button key={star} type="button" onClick={() => setRating(star)} className={`text-3xl transition-all duration-200 hover:scale-110 ${star <= rating ? 'text-yellow-500' : 'text-gray-400'}`}>
                      ⭐
                    </button>
                  ))}
                  <span className="ml-4 text-sm opacity-70">{rating > 0 ? `${rating}/5 stars` : 'Click to rate'}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Subject *</label>
                <input type="text" required value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full p-4 rounded-xl glass-effect outline-none" placeholder="Feedback subject" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message *</label>
                <textarea required rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full p-4 rounded-xl glass-effect outline-none resize-none" placeholder="Your detailed feedback..." />
              </div>

              <button type="submit" disabled={isSubmitting} className={`w-full p-4 rounded-xl font-semibold transition-all duration-500 shadow-lg hover:shadow-2xl ${isSubmitting ? 'bg-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 hover-lift'}`}>
                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}