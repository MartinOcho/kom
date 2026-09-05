import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import crypto from 'crypto';

const ADMIN_SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'change-this-secret';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('ochokom_admin')?.value;
  const expected = crypto.createHmac('sha256', ADMIN_SESSION_SECRET).update('ochokom-admin').digest('hex');

  if (token !== expected) {
    redirect('/admin/login');
  }

  return <>{children}</>;
}
