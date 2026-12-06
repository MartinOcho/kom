DO $$
BEGIN
  IF to_regclass('public.projects') IS NOT NULL THEN
    ALTER TABLE "projects" ADD COLUMN IF NOT EXISTS "slug" TEXT;

    UPDATE "projects"
    SET "slug" = COALESCE(
      NULLIF(
        TRIM(BOTH '-' FROM REGEXP_REPLACE(
          REGEXP_REPLACE(LOWER(TRANSLATE("title", 'àâäéèêëîïôöùûüç', 'aaaeeeeiioouuuc')), '[^a-z0-9]+', '-', 'g'),
          '(^-+|-+$)',
          '',
          'g'
        )),
        ''
      ),
      'projet'
    ) || '-' || "id"
    WHERE "slug" IS NULL;

    ALTER TABLE "projects" ALTER COLUMN "slug" SET NOT NULL;
    CREATE UNIQUE INDEX IF NOT EXISTS "projects_slug_key" ON "projects"("slug");
  END IF;
END $$;
