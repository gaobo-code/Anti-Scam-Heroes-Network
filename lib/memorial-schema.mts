import { sql } from "drizzle-orm";
import { boolean, index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const memorialHistory = pgTable("memorial_history", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  dateTime: timestamp("date_time", { withTimezone: true }).notNull().defaultNow(),
  flower: text().notNull(),
  tribute: text().notNull(),
  approved: boolean(),
}, (table) => [
  index("memorial_history_date_time_idx").on(table.dateTime),
  index("memorial_history_approved_idx").on(table.approved),
  index("memorial_history_approved_order_idx").on(table.dateTime.desc(), table.id.desc())
    .where(sql`${table.approved}`),
]);
