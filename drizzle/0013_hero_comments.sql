CREATE TABLE "hero_comments" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "hero_comments_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"hero" integer NOT NULL,
	"body" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approved" boolean
);
--> statement-breakpoint
CREATE INDEX "hero_comments_hero_idx" ON "hero_comments" USING btree ("hero");--> statement-breakpoint
CREATE INDEX "hero_comments_created_at_idx" ON "hero_comments" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "hero_comments_approved_idx" ON "hero_comments" USING btree ("approved");
--> statement-breakpoint
WITH moved AS (
  DELETE FROM "sentencing_proposal_comments"
  WHERE "proposal_id" = 0
  RETURNING "id", "body", "created_at", "approved"
)
INSERT INTO "hero_comments" ("id", "hero", "body", "created_at", "approved")
OVERRIDING SYSTEM VALUE
SELECT "id", 1, "body", "created_at", "approved" FROM moved;
--> statement-breakpoint
SELECT setval(
  'hero_comments_id_seq',
  COALESCE(MAX("id"), 1),
  MAX("id") IS NOT NULL
) FROM "hero_comments";
