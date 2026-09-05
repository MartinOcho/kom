import { NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE, buildAdminSessionCookieValue } from '@/lib/admin-session';

const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '';

function hashPassword(password: string): string {
  return Array.from(new Uint8Array(
    new TextEncoder().encode(password),
  )).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!ADMIN_PASSWORD_HASH) {
      return NextResponse.json({ error: 'La configuration admin est manquante.' }, { status: 500 });
    }

    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password));
    const hashHex = Array.from(new Uint8Array(hash))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');

    if (hashHex !== ADMIN_PASSWORD_HASH) {
      return NextResponse.json({ error: 'Mot de passe incorrect.' }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    const value = await buildAdminSessionCookieValue();

    response.cookies.set({
      name: ADMIN_SESSION_COOKIE,
      value,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });
  }
}
