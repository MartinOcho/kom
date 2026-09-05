import { NextResponse } from 'next/server';
import crypto from 'crypto';

const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '';
const ADMIN_SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'change-this-secret';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!ADMIN_PASSWORD_HASH) {
      return NextResponse.json({ error: 'La configuration admin est manquante.' }, { status: 500 });
    }

    const hash = crypto.createHash('sha256').update(password).digest('hex');
    if (hash !== ADMIN_PASSWORD_HASH) {
      return NextResponse.json({ error: 'Mot de passe incorrect.' }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    const token = crypto.createHmac('sha256', ADMIN_SESSION_SECRET).update('ochokom-admin').digest('hex');

    response.cookies.set({
      name: 'ochokom_admin',
      value: token,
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
