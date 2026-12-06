DROP INDEX "sentencing_proposal_comments_proposal_id_idx";--> statement-breakpoint
ALTER TABLE "sentencing_proposal_comments" ALTER COLUMN "proposal_id" SET DATA TYPE integer USING "proposal_id"::integer;--> statement-breakpoint
CREATE INDEX "sentencing_proposal_comments_created_at_idx" ON "sentencing_proposal_comments" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "sentencing_proposal_comments_approved_idx" ON "sentencing_proposal_comments" USING btree ("approved");--> statement-breakpoint
CREATE INDEX "sentencing_proposal_comments_proposal_id_idx" ON "sentencing_proposal_comments" USING btree ("proposal_id");
