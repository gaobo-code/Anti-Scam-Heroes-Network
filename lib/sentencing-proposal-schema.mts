import { sql } from "drizzle-orm";
import { check, integer, pgTable, text } from "drizzle-orm/pg-core";

export const sentencingProposalSupport = pgTable("sentencing_proposal_support", {
  proposalId: text("proposal_id").primaryKey(),
  supportCount: integer("support_count").notNull(),
}, (table) => [
  check("sentencing_proposal_support_count_nonnegative", sql`${table.supportCount} >= 0`),
]);

