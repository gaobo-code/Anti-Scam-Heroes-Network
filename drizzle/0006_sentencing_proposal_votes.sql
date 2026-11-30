CREATE TABLE "sentencing_proposal_votes" (
	"proposal_id" text NOT NULL,
	"browser_id" text NOT NULL,
	CONSTRAINT "sentencing_proposal_votes_proposal_id_browser_id_pk" PRIMARY KEY("proposal_id","browser_id")
);
