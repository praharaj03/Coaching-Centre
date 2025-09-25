'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import { useTheme } from './contexts/ThemeContext';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const linkClass = `px-4 py-3 font-bold transition-colors rounded-lg block w-full text-center ${
    isDark ? 'text-white hover:bg-white hover:text-black' : 'text-black hover:bg-black hover:text-white'
  }`;
  
  return (
    <nav className={`backdrop-blur-md border-b shadow-2xl transition-all duration-300 sticky top-0 z-50 ${
      isDark ? 'bg-black/20 border-white/20' : 'bg-white/20 border-black/20'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center min-h-16">
          <Link href="/" className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:from-pink-600 hover:to-purple-600 transition-all duration-300">
            Future Foundation
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2 lg:gap-6">
            <Link href="/home" className={`px-3 py-2 font-bold transition-colors rounded-lg ${
              isDark ? 'text-white hover:bg-white hover:text-black' : 'text-black hover:bg-black hover:text-white'
            }`}>Home</Link>
            <Link href="/students" className={`px-3 py-2 font-bold transition-colors rounded-lg ${
              isDark ? 'text-white hover:bg-white hover:text-black' : 'text-black hover:bg-black hover:text-white'
            }`}>Students</Link>
            <Link href="/teachers" className={`px-3 py-2 font-bold transition-colors rounded-lg ${
              isDark ? 'text-white hover:bg-white hover:text-black' : 'text-black hover:bg-black hover:text-white'
            }`}>Teachers</Link>
            <Link href="/contact" className={`px-3 py-2 font-bold transition-colors rounded-lg ${
              isDark ? 'text-white hover:bg-white hover:text-black' : 'text-black hover:bg-black hover:text-white'
            }`}>Contact</Link>
            
            <button
              onClick={toggleTheme}
              className={`p-3 transition-all duration-300 rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center ${
                isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
              }`}
            >
              <span className={isDark ? 'text-white' : 'text-black'}>
                {isDark ? '☀' : '☾'}
              </span>
            </button>
            
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 transition-all duration-300 hover-lift min-h-[44px]"
              >
                Logout
              </button>
            ) : (
              <Link href="/login" className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover-lift min-h-[44px] flex items-center">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center ${
              isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-5 h-0.5 transition-all duration-300 ${
                isDark ? 'bg-white' : 'bg-black'
              } ${isMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></span>
              <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${
                isDark ? 'bg-white' : 'bg-black'
              } ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${
                isDark ? 'bg-white' : 'bg-black'
              } ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></span>
            </div>
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 pb-4' : 'max-h-0'
        }`}>
          <div className="flex flex-col gap-2 pt-4">
            <Link href="/home" className={linkClass} onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/students" className={linkClass} onClick={() => setIsMenuOpen(false)}>Students</Link>
            <Link href="/teachers" className={linkClass} onClick={() => setIsMenuOpen(false)}>Teachers</Link>
            <Link href="/contact" className={linkClass} onClick={() => setIsMenuOpen(false)}>Contact</Link>
            
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={toggleTheme}
                className={`p-3 transition-all duration-300 rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center ${
                  isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                <span className={isDark ? 'text-white' : 'text-black'}>
                  {isDark ? '☀' : '☾'}
                </span>
              </button>
              
              {isAuthenticated ? (
                <button
                  onClick={() => { logout(); setIsMenuOpen(false); }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 transition-all duration-300 hover-lift min-h-[44px]"
                >
                  Logout
                </button>
              ) : (
                <Link href="/login" className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover-lift min-h-[44px] flex items-center" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}