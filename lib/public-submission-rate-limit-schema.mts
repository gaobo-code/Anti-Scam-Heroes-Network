import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const publicSubmissionRateLimits = pgTable("public_submission_rate_limits", {
  endpoint: text().primaryKey(),
  requestTimes: timestamp("request_times", { withTimezone: true }).array().notNull(),
});
