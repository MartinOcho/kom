import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        imageUrl: true,
        logoUrl: true,
        projectUrl: true,
        technologies: true,
      },
    });

    return NextResponse.json({ projects }, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('Impossible de charger les projets depuis la base de données.', error);
    return NextResponse.json(
      { error: 'Impossible de charger les projets pour le moment.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
