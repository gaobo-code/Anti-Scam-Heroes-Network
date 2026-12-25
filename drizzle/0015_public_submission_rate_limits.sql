CREATE TABLE "public_submission_rate_limits" (
	"endpoint" text PRIMARY KEY NOT NULL,
	"request_times" timestamp with time zone[] NOT NULL
);
