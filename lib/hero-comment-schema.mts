import { boolean, index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const heroComments = pgTable("hero_comments", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  hero: integer("hero").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  approved: boolean(),
}, (table) => [
  index("hero_comments_hero_idx").on(table.hero),
  index("hero_comments_created_at_idx").on(table.createdAt),
  index("hero_comments_approved_idx").on(table.approved),
]);

