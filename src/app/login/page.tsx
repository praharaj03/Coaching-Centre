'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();

  const validCredentials = [
    { email: 'admin@futurefoundation.edu', password: 'admin123' },
    { email: 'teacher@futurefoundation.edu', password: 'teacher123' }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = validCredentials.some(
      cred => cred.email === email && cred.password === password
    );
    
    if (isValid) {
      login();
      router.push('/home');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${
      isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'
    }`}>
      <div className="w-full max-w-md p-8 rounded-3xl glass-effect shadow-2xl hover-lift">
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={() => router.push('/')}
            className={`px-4 py-2 rounded-full border transition-colors ${
              isDark ? 'border-white hover:bg-white hover:text-black' : 'border-black hover:bg-black hover:text-white'
            }`}
          >
            ← Home
          </button>
          
          <button
            onClick={toggleTheme}
            className={`p-2 transition-all duration-300 ${
              isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
          >
            <span className={isDark ? 'text-white' : 'text-black'}>
              {isDark ? '☀' : '☾'}
            </span>
          </button>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Login</h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin} className="space-y-6">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`w-full p-4 rounded-lg border-2 outline-none transition-colors ${
              isDark ? 'bg-gray-800 border-gray-600 text-white focus:border-white' : 'bg-white border-gray-300 focus:border-black'
            }`}
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={`w-full p-4 rounded-lg border-2 outline-none transition-colors ${
              isDark ? 'bg-gray-800 border-gray-600 text-white focus:border-white' : 'bg-white border-gray-300 focus:border-black'
            }`}
          />
          
          <button
            type="submit"
            className="w-full p-4 rounded-xl font-semibold transition-all duration-500 shadow-lg hover:shadow-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 hover-lift relative overflow-hidden group"
          >
            <span className="relative z-10">Login</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
        </form>
        
        <div className={`mt-8 p-4 rounded-xl text-sm glass-effect ${
          isDark ? 'text-gray-300' : 'text-gray-700'
        }`}>
          <p className="font-semibold mb-2 text-purple-600">Demo Credentials:</p>
          <p className="mb-1">Admin: admin@futurefoundation.edu / admin123</p>
          <p>Teacher: teacher@futurefoundation.edu / teacher123</p>
        </div>
      </div>
    </div>
  );
}