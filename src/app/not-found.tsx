'use client';

import Link from 'next/link';
import { useTheme } from '../contexts/ThemeContext';

export default function NotFound() {
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 ${
        isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'
      }`}
    >
      <div className="text-center max-w-2xl w-full">
        <div className="glass-effect rounded-3xl p-8 sm:p-12 animate-float hover-lift">
          <div className="mb-8">
            <h1 className="text-8xl sm:text-9xl font-bold bg-gradient-to-r from-red-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
              404
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Page Not Found
            </h2>
            <p className="text-lg opacity-80 mb-8">
              Oops! The page you&apos;re looking for seems to have wandered off into the digital void.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              href="/"
              className="inline-block px-8 py-4 rounded-full font-semibold text-lg transition-all duration-500 hover-lift bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-2xl"
            >
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-block px-8 py-4 rounded-full font-semibold text-lg transition-all duration-500 hover-lift bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:from-gray-700 hover:to-gray-800 shadow-lg hover:shadow-2xl"
            >
              Go Back
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm opacity-70">
            <div className="glass-effect rounded-xl p-4 hover-lift">
              <div className="text-2xl mb-2">🏠</div>
              <p>Return to homepage</p>
            </div>
            <div className="glass-effect rounded-xl p-4 hover-lift">
              <div className="text-2xl mb-2">🔍</div>
              <p>Check the URL</p>
            </div>
            <div className="glass-effect rounded-xl p-4 hover-lift">
              <div className="text-2xl mb-2">📞</div>
              <p>Contact support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
