ALTER TABLE "memorial_history" ALTER COLUMN "approved" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "memorial_history" ALTER COLUMN "approved" DROP NOT NULL;--> statement-breakpoint
-- Before this migration, false meant pending review.
UPDATE "memorial_history" SET "approved" = NULL WHERE "approved" IS FALSE;
