CREATE TABLE "memorial_history" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "memorial_history_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"date_time" timestamp with time zone DEFAULT now() NOT NULL,
	"flower" text NOT NULL,
	"tribute" text NOT NULL
);
--> statement-breakpoint
CREATE INDEX "memorial_history_date_time_idx" ON "memorial_history" USING btree ("date_time");