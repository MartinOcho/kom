import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { ADMIN_SESSION_COOKIE, validateAdminSessionToken } from '@/lib/admin-session';

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (await validateAdminSessionToken(token)) {
    redirect('/admin/testimonials');
  }

  redirect('/admin/login');
}
