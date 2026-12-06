import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { ADMIN_SESSION_COOKIE, validateAdminSessionToken } from '@/lib/admin-session';
import { getAvailableProjectSlug, slugifyProjectTitle } from '@/lib/project-slug';

export const dynamic = 'force-dynamic';

const projectAssetUrl = z.string().trim().max(500).refine((value) => {
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}).optional().or(z.literal(''));

const projectSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(1).max(2000),
  imageUrl: projectAssetUrl,
  logoUrl: projectAssetUrl,
  projectUrl: z.string().url().max(500).refine((value) => /^https?:\/\//i.test(value)).optional().or(z.literal('')),
  technologies: z.array(z.string().trim().min(1).max(40)).max(12),
  isPublished: z.boolean(),
});

const updateProjectSchema = projectSchema.extend({
  id: z.string().min(1),
});

type ProjectData = z.infer<typeof projectSchema>;

async function findAvailableProjectSlug(title: string, excludedSlug?: string) {
  const baseSlug = slugifyProjectTitle(title);
  const projects = await prisma.project.findMany({
    where: { slug: { startsWith: baseSlug } },
    select: { slug: true },
  });

  return getAvailableProjectSlug(title, projects.map((project) => project.slug), excludedSlug);
}

function toProjectData(data: ProjectData) {
  return {
    ...data,
    imageUrl: data.imageUrl || null,
    logoUrl: data.logoUrl || null,
    projectUrl: data.projectUrl || null,
  };
}

async function isAdmin() {
  const cookieStore = await cookies();
  return validateAdminSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  const projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Données JSON invalides.' }, { status: 400 });
  }

  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Vérifiez les informations du projet.' }, { status: 400 });
  }

  const project = await prisma.project.create({
    data: {
      ...toProjectData(parsed.data),
      slug: await findAvailableProjectSlug(parsed.data.title),
    },
  });

  return NextResponse.json({ project }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Données JSON invalides.' }, { status: 400 });
  }

  const parsed = updateProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Vérifiez les informations du projet.' }, { status: 400 });
  }

  const { id, ...data } = parsed.data;
  const existingProject = await prisma.project.findUnique({
    where: { id },
    select: { id: true, title: true, slug: true },
  });
  if (!existingProject) {
    return NextResponse.json({ error: 'Projet introuvable.' }, { status: 404 });
  }

  const project = await prisma.project.update({
    where: { id },
    data: {
      ...toProjectData(data),
      slug: data.title === existingProject.title
        ? existingProject.slug
        : await findAvailableProjectSlug(data.title, existingProject.slug),
    },
  });

  return NextResponse.json({ project });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Identifiant de projet requis.' }, { status: 400 });
  }

  const result = await prisma.project.deleteMany({ where: { id } });
  if (result.count === 0) {
    return NextResponse.json({ error: 'Projet introuvable.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
