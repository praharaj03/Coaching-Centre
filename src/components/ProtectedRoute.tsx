'use client';

import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/login');
    } else if (!isLoading && adminOnly && user?.role !== 'admin') {
      router.replace('/home');
    }
  }, [isAuthenticated, isLoading, user, adminOnly, router]);

  if (isLoading || !isAuthenticated || (adminOnly && user?.role !== 'admin')) {
    return <div role="status" className="min-h-screen flex items-center justify-center">Checking your session…</div>;
  }

  return <>{children}</>;
}
