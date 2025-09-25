'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Link from 'next/link';
import StudentsCarousel from '../components/StudentsCarousel';
import CallButton from '../components/CallButton';

export default function RootPage() {
  const [isMobile, setIsMobile] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col ${
      isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'
    }`}>
      <Navbar />
      <div className="flex-1">
        {/* Hero Section with Carousel */}
        <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden mb-8 sm:mb-12">
          <div className="absolute inset-0 flex animate-scroll">
            {[...Array(10)].map((_, i) => (
              <img key={i} src={`/el.jpg`} alt={`Education ${i + 1}`} className="w-1/5 h-full object-cover flex-shrink-0" />
            ))}
            {[...Array(10)].map((_, i) => (
              <img key={i + 10} src={`/el.jpg`} alt={`Education ${i + 11}`} className="w-1/5 h-full object-cover flex-shrink-0" />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70"></div>
          
          {/* Login Card Overlay - Mobile Responsive */}
          <div className="absolute inset-x-4 bottom-4 sm:right-8 sm:top-1/2 sm:transform sm:-translate-y-1/2 sm:inset-x-auto">
            <div className="glass-effect rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-sm mx-auto sm:mx-0 animate-float">
              <h2 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Welcome Back
              </h2>
              <p className="text-xs sm:text-sm opacity-80 mb-4 sm:mb-6">Access your learning dashboard</p>
              <Link
                href="/login"
                className="w-full inline-block px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-500 hover-lift bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 text-center min-h-[44px] flex items-center justify-center"
              >
                Login
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16 px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent leading-tight">
              Future Foundation
            </h1>
            <p className="text-base sm:text-lg md:text-xl opacity-90 leading-relaxed max-w-3xl mx-auto px-2">
              Empowering minds, shaping futures through excellence in education. Join thousands of successful students in their journey to academic excellence.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 rounded-3xl glass-effect hover-lift">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                5000+
              </div>
              <h3 className="text-xl font-semibold mb-2">Students Enrolled</h3>
              <p className="opacity-70">Active learners across all programs</p>
            </div>
            
            <div className="text-center p-8 rounded-3xl glass-effect hover-lift">
              <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                98%
              </div>
              <h3 className="text-xl font-semibold mb-2">Success Rate</h3>
              <p className="opacity-70">Students achieving their goals</p>
            </div>
            
            <div className="text-center p-8 rounded-3xl glass-effect hover-lift">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Educators</h3>
              <p className="opacity-70">Qualified and experienced faculty</p>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-3xl glass-effect hover-lift">
              <div className="text-3xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold mb-4">Quality Education</h3>
              <p className="opacity-80">Comprehensive curriculum designed by industry experts to ensure practical knowledge and theoretical understanding.</p>
            </div>
            
            <div className="p-8 rounded-3xl glass-effect hover-lift">
              <div className="text-3xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold mb-4">Proven Results</h3>
              <p className="opacity-80">Track record of excellence with students consistently achieving top ranks in competitive examinations.</p>
            </div>
          </div>

          {/* Testimonial Section */}
          <div className="mb-16 text-center">
            <div className="max-w-4xl mx-auto p-8 rounded-3xl glass-effect">
              <div className="text-4xl mb-4">“</div>
              <p className="text-lg italic mb-6 leading-relaxed">
                Future Foundation transformed my approach to learning. The personalized attention and expert guidance helped me secure AIR 15 in JEE. The faculty dedication and innovative teaching methods made complex concepts simple.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-500">
                  <img src="/stu.jpg" alt="Arjun Sharma" className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">Arjun Sharma</h4>
                  <p className="text-sm opacity-70">IIT JEE AIR 15, 2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* Top Students Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
              Our Top Achievers
            </h2>
            <p className="text-center opacity-70 mb-8">Meet our star performers who excelled in competitive exams</p>
            <div className="relative">
              <div className="overflow-hidden rounded-xl touch-pan-x">
                <div className="flex transition-transform duration-700 ease-out select-none" id="students-carousel">
                  {[0, 1, 2].map((slideIndex) => {
                    const students = [
                      // Slide 1
                      [{ name: 'Arjun Sharma', achievement: 'IIT JEE AIR 15', score: '99.8%' },
                       { name: 'Priya Patel', achievement: 'NEET AIR 8', score: '99.9%' },
                       { name: 'Rahul Kumar', achievement: 'JEE Mains 100%ile', score: '99.7%' },
                       { name: 'Sneha Gupta', achievement: 'CBSE Topper', score: '98.6%' },
                       { name: 'Vikash Singh', achievement: 'State Rank 1', score: '99.2%' }],
                      // Slide 2
                      [{ name: 'Ananya Das', achievement: 'KVPY Scholar', score: '98.9%' },
                       { name: 'Rohan Mehta', achievement: 'NTSE Winner', score: '99.1%' },
                       { name: 'Kavya Reddy', achievement: 'Olympiad Gold', score: '98.4%' },
                       { name: 'Aditya Jain', achievement: 'JEE Advanced AIR 25', score: '99.3%' },
                       { name: 'Ishita Agarwal', achievement: 'AIIMS Qualifier', score: '99.0%' }],
                      // Slide 3
                      [{ name: 'Karan Verma', achievement: 'BITSAT 99%ile', score: '98.8%' },
                       { name: 'Riya Bansal', achievement: 'CLAT AIR 12', score: '99.4%' },
                       { name: 'Harsh Pandey', achievement: 'NDA Selected', score: '98.7%' },
                       { name: 'Tanya Kapoor', achievement: 'CA Foundation Topper', score: '99.6%' },
                       { name: 'Siddharth Roy', achievement: 'GATE AIR 18', score: '99.5%' }]
                    ];
                    
                    return (
                      <div key={slideIndex} className="w-full flex-shrink-0 flex justify-center space-x-2 sm:space-x-4 px-4">
                        {students[slideIndex].slice(0, isMobile ? 3 : 5).map((student, i) => (
                          <div key={i} className="text-center group cursor-pointer flex-shrink-0 w-20 sm:w-28">
                            <div className="relative w-16 h-16 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-2 sm:mb-4 mx-auto border-2 sm:border-4 border-gradient-to-r from-purple-500 to-pink-500 p-1 group-hover:scale-105 transition-transform duration-300">
                              <img src="/stu.jpg" alt={student.name} className="w-full h-full object-cover rounded-full" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full flex items-end justify-center pb-1 sm:pb-2">
                                <span className="text-white text-xs font-bold">{student.score}</span>
                              </div>
                            </div>
                            <h4 className="font-semibold text-xs sm:text-sm mb-1">{student.name}</h4>
                            <p className="text-xs opacity-70 leading-tight">{student.achievement}</p>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Dots Navigation */}
              <div className="flex justify-center mt-6 space-x-2">
                {[0, 1, 2].map((dotIndex) => (
                  <button
                    key={dotIndex}
                    className="w-3 h-3 rounded-full transition-all duration-300 carousel-dot"
                    data-slide={dotIndex}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <StudentsCarousel />
      <CallButton />
    </div>
  );
}