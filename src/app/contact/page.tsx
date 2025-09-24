'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';

export default function ContactPage() {
  const { isDark } = useTheme();
  const router = useRouter();

  return (
    <div className={`min-h-screen flex flex-col ${
      isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'
    }`}>
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-6 sm:py-12">
        <button 
          onClick={() => router.back()}
          className="mb-6 cool-back-btn"
        >
          <span className="bending-arrow">↩</span>
          Back
        </button>
        
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Developer Contact</h1>
        
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl p-8 sm:p-12 shadow-2xl glass-effect hover-lift">
          <div className="text-center mb-8">
            <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold ${
              isDark ? 'bg-white text-black' : 'bg-black text-white'
            }`}>
              A
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">Abhisek Praharaj</h2>
            <p className="text-lg opacity-75">Full Stack Developer</p>
          </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="p-6 rounded-xl glass-effect hover-lift">
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <p className="flex items-center gap-3">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                      <span>abhisekpraharaj246@gmail.com</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                      <span>Deulbarh, Purba Medinipur, 721427</span>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="p-6 rounded-xl glass-effect hover-lift">
                  <h3 className="text-lg font-semibold mb-4">Professional Links</h3>
                  <div className="space-y-3">

                    <a href="https://www.linkedin.com/in/praharajabhisek" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-75 transition-opacity">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      <span>linkedin.com/in/praharajabhisek</span>
                    </a>
                    <a href="https://www.instagram.com/ryomen7214?igsh=MTQ5Z3Vjc3Z3eHljdA==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-75 transition-opacity">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                      <span>instagram.com/ryomen7214</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-6 rounded-xl glass-effect hover-lift">
              <h3 className="text-lg font-semibold mb-4">About the Developer</h3>
              <p className="leading-relaxed">
                Experienced full-stack developer specializing in modern web technologies including React, Next.js, 
                TypeScript, and Node.js. Passionate about creating user-friendly applications with clean, 
                maintainable code. Available for freelance projects and consultations.
              </p>
            </div>
            
            <div className="text-center mt-8">
              <button className="px-8 py-4 rounded-full font-semibold transition-all duration-500 shadow-lg hover:shadow-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 hover-lift">
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}