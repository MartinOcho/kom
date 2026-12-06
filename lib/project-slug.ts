export function slugifyProjectTitle(value: string) {
  const slug = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return slug || 'projet';
}

export function getAvailableProjectSlug(
  title: string,
  existingSlugs: readonly string[],
  excludedSlug?: string,
) {
  const baseSlug = slugifyProjectTitle(title);
  const takenSlugs = new Set(existingSlugs.filter((slug) => slug !== excludedSlug));
  const candidates = Array.from({ length: takenSlugs.size + 1 }, (_, index) =>
    index === 0 ? baseSlug : `${baseSlug}-${index + 1}`,
  );
  const availableSlug = candidates.find((slug) => !takenSlugs.has(slug));

  if (!availableSlug) {
    throw new Error('Impossible de générer un slug disponible.');
  }

  return availableSlug;
}
