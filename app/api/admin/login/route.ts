import { NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE, buildAdminSessionCookieValue } from '@/lib/admin-session';
import { verifyAdminPassword } from '@/lib/admin-password';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });
  }

  if (
    typeof body !== 'object' ||
    body === null ||
    !('identifier' in body) ||
    !('password' in body) ||
    typeof body.identifier !== 'string' ||
    typeof body.password !== 'string'
  ) {
    return NextResponse.json({ error: 'Identifiant ou mot de passe invalide.' }, { status: 400 });
  }

  if (!process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET.length < 32) {
    return NextResponse.json({ error: 'La configuration de session admin est manquante.' }, { status: 500 });
  }

  const identifier = body.identifier.trim().toLowerCase();
  const admin = await prisma.user.findFirst({
    where: {
      role: 'ADMIN',
      OR: [{ email: identifier }, { username: identifier }],
    },
    select: { password: true },
  });

  if (!admin || !(await verifyAdminPassword(body.password, admin.password))) {
    return NextResponse.json({ error: 'Identifiant ou mot de passe incorrect.' }, { status: 401 });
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
}
