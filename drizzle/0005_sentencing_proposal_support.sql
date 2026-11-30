CREATE TABLE "sentencing_proposal_support" (
	"proposal_id" text PRIMARY KEY NOT NULL,
	"support_count" integer NOT NULL,
	CONSTRAINT "sentencing_proposal_support_count_nonnegative" CHECK ("sentencing_proposal_support"."support_count" >= 0)
);
