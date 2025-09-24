'use client';

import Link from 'next/link';
import { useAuth } from './contexts/AuthContext';
import { useTheme } from './contexts/ThemeContext';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  
  const linkClass = `px-3 py-2 font-bold transition-colors ${
    isDark ? 'text-white hover:bg-white hover:text-black' : 'text-black hover:bg-black hover:text-white'
  }`;
  
  return (
    <nav className={`backdrop-blur-md border-b shadow-2xl transition-all duration-300 ${
      isDark ? 'bg-black/20 border-white/20' : 'bg-white/20 border-black/20'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center min-h-16 py-2 sm:py-0 gap-4 sm:gap-0">
          <Link href="/" className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:from-pink-600 hover:to-purple-600 transition-all duration-300">
            Future Foundation
          </Link>
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 lg:gap-8">
            <Link href="/home" className={`${linkClass} rounded-lg text-sm sm:text-base`}>Home</Link>
            <Link href="/students" className={`${linkClass} rounded-lg text-sm sm:text-base`}>Students</Link>
            <Link href="/teachers" className={`${linkClass} rounded-lg text-sm sm:text-base`}>Teachers</Link>
            <Link href="/contact" className={`${linkClass} rounded-lg text-sm sm:text-base`}>Contact</Link>
            
            <button
              onClick={toggleTheme}
              className={`p-2 sm:p-3 transition-all duration-300 text-sm sm:text-base ${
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
                className="px-4 py-2 rounded-full text-sm sm:text-base bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 transition-all duration-300 hover-lift"
              >
                Logout
              </button>
            ) : (
              <Link href="/login" className="px-4 py-2 rounded-full text-sm sm:text-base bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover-lift">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}