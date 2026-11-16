import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/home');
  return <>{children}</>;
}
