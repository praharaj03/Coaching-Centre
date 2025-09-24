'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-md p-8 border-2 border-black">
        <button 
          onClick={() => router.back()}
          className="mb-4 px-3 py-1 border border-black hover:bg-black hover:text-white transition-colors"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-center mb-8">
          {isLogin ? 'Login' : 'Sign Up'}
        </h1>
        
        <form className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border border-gray-300 focus:border-black outline-none"
            />
          )}
          
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-gray-300 focus:border-black outline-none"
          />
          
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-gray-300 focus:border-black outline-none"
          />
          
          <button
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              login();
              router.push('/home');
            }}
            className="w-full bg-black text-white p-3 hover:bg-gray-800 transition-colors"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        
        <p className="text-center mt-6">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="underline hover:no-underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}