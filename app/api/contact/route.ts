import { NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import fs from 'fs/promises';
import path from 'path';

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(1),
  message: z.string().min(5),
  honeypot: z.string().optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch (err) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.format() }, { status: 400 });
  }

  // simple honeypot anti-bot
  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // attempt to persist via Prisma
  try {
    await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone ?? null,
        subject: parsed.data.subject,
        message: parsed.data.message,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const e = err instanceof Error ? err : new Error(String(err));
    console.error('Prisma save failed:', e.message);
    // proceed to fallback
  }

  // Fallback: append to local data file
  try {
    const dataDir = path.join(process.cwd(), 'data');
    await fs.mkdir(dataDir, { recursive: true });
    const filePath = path.join(dataDir, 'contacts.json');
    let arr: Array<Record<string, unknown>> = [];
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      const parsedRaw = JSON.parse(raw || '[]');
      if (Array.isArray(parsedRaw)) arr = parsedRaw as Array<Record<string, unknown>>;
    } catch (e) {
      arr = [];
    }
    arr.push({
      id: Date.now().toString(),
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone ?? null,
      subject: parsed.data.subject,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
    });
    await fs.writeFile(filePath, JSON.stringify(arr, null, 2), 'utf-8');
    return NextResponse.json({ ok: true, fallback: true });
  } catch (err) {
    const e = err instanceof Error ? err : new Error(String(err));
    console.error('Fallback save failed:', e.message);
    return NextResponse.json({ error: 'Unable to save contact' }, { status: 500 });
  }
}
