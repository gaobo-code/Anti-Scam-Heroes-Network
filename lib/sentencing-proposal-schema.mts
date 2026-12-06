import { sql } from "drizzle-orm";
import { boolean, check, index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const sentencingProposalSupport = pgTable("sentencing_proposal_support", {
  proposalId: text("proposal_id").primaryKey(),
  supportCount: integer("support_count").notNull(),
}, (table) => [
  check("sentencing_proposal_support_count_nonnegative", sql`${table.supportCount} >= 0`),
]);

export const sentencingProposalComments = pgTable("sentencing_proposal_comments", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  proposalId: integer("proposal_id").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  approved: boolean(),
}, (table) => [
  index("sentencing_proposal_comments_proposal_id_idx").on(table.proposalId),
  index("sentencing_proposal_comments_created_at_idx").on(table.createdAt),
  index("sentencing_proposal_comments_approved_idx").on(table.approved),
]);

