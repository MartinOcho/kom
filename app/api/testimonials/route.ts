import { NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import fs from 'fs/promises';
import path from 'path';

const testimonialSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  role: z.string().trim().max(120).optional().or(z.literal('')),
  content: z.string().trim().min(20).max(600),
  rating: z.number().int().min(1).max(5),
  isPublished: z.boolean().optional().default(true),
});

function stripToNull(value?: string) {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        company: true,
        role: true,
        content: true,
        rating: true,
      },
    });

    return NextResponse.json({ testimonials });
  } catch (error) {
    try {
      const filePath = path.join(process.cwd(), 'data', 'testimonials.json');
      const raw = await fs.readFile(filePath, 'utf-8');
      const fallback = JSON.parse(raw || '[]');
      const published = Array.isArray(fallback)
        ? fallback.filter((item: any) => item.isPublished !== false)
        : [];
      return NextResponse.json({ testimonials: published });
    } catch {
      return NextResponse.json({ testimonials: [] });
    }
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Données JSON invalides.' }, { status: 400 });
  }

  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Vérifiez les données du témoignage.', details: parsed.error.format() }, { status: 400 });
  }

  const data = parsed.data;

  try {
    const testimonial = await prisma.testimonial.create({
      data: {
        name: data.name,
        company: stripToNull(data.company),
        role: stripToNull(data.role),
        content: data.content,
        rating: data.rating,
        isPublished: data.isPublished,
      },
    });

    return NextResponse.json({ ok: true, testimonial });
  } catch (error) {
    const filePath = path.join(process.cwd(), 'data', 'testimonials.json');
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    let arr: Array<Record<string, unknown>> = [];
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      const parsedRaw = JSON.parse(raw || '[]');
      if (Array.isArray(parsedRaw)) arr = parsedRaw as Array<Record<string, unknown>>;
    } catch {
      arr = [];
    }

    arr.push({
      id: `fallback-${Date.now()}`,
      name: data.name,
      company: stripToNull(data.company),
      role: stripToNull(data.role),
      content: data.content,
      rating: data.rating,
      isPublished: data.isPublished,
      createdAt: new Date().toISOString(),
    });

    await fs.writeFile(filePath, JSON.stringify(arr, null, 2), 'utf-8');
    return NextResponse.json({ ok: true, fallback: true });
  }
}
