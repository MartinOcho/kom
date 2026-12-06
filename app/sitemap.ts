import { MetadataRoute } from "next";
import prisma from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://ochokom.com";
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  try {
    const projects = await prisma.project.findMany({
      where: { isPublished: true },
      select: { slug: true },
    });

    return [
      ...staticRoutes,
      ...projects.map((project) => ({
        url: `${baseUrl}/projets/${project.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ];
  } catch (error) {
    console.error("Impossible de charger les projets pour le sitemap.", error);
    return staticRoutes;
  }
}
