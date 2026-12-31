-- Sync schema drift between 0_init and schema.prisma (idempotent for both fresh and pushed databases)

-- 1. Add missing users.profile_data column
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "profile_data" JSONB;

-- 2. Create missing system_settings table
CREATE TABLE IF NOT EXISTS "system_settings" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "school_id" TEXT,
    "category" TEXT NOT NULL DEFAULT 'GENERAL',
    "description" TEXT,
    "is_public" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "system_settings_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "system_settings_category_idx" ON "system_settings"("category");
CREATE INDEX IF NOT EXISTS "system_settings_school_id_idx" ON "system_settings"("school_id");
CREATE UNIQUE INDEX IF NOT EXISTS "system_settings_key_school_id_key" ON "system_settings"("key", "school_id");

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'system_settings_school_id_fkey'
    ) THEN
        ALTER TABLE "system_settings"
            ADD CONSTRAINT "system_settings_school_id_fkey"
            FOREIGN KEY ("school_id") REFERENCES "schools"("id")
            ON DELETE SET NULL ON UPDATE CASCADE;
    END IF;
END $$;

-- 3. Create missing sequence_counters table
CREATE TABLE IF NOT EXISTS "sequence_counters" (
    "id" TEXT NOT NULL,
    "prefix" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "school_id" TEXT,
    "current_val" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sequence_counters_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "sequence_counters_prefix_year_school_id_key" ON "sequence_counters"("prefix", "year", "school_id");
