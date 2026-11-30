import "server-only";

import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { getDatabase } from "@/lib/db";
import { memorialHistory } from "@/lib/memorial-schema.mts";
import { historyFlowerLimit } from "../flower-bed";
import { flowers, type FlowerId } from "../flowers";

const pageSize = 10;
const approvedOnly = sql`${memorialHistory.approved}`;
const historyFields = {
  id: memorialHistory.id,
  dateTime: memorialHistory.dateTime,
  flower: memorialHistory.flower,
  tribute: memorialHistory.tribute,
};

export async function getRecentMemorialFlowers() {
  const records = await getDatabase()
    .select({ flower: sql<FlowerId>`${memorialHistory.flower}` })
    .from(memorialHistory)
    .where(and(
      inArray(memorialHistory.flower, flowers.map(({ id }) => id)),
      sql`${memorialHistory.dateTime} BETWEEN CURRENT_TIMESTAMP - INTERVAL '240 hours' AND CURRENT_TIMESTAMP`,
    ))
    .orderBy(desc(memorialHistory.dateTime), desc(memorialHistory.id))
    .limit(historyFlowerLimit);
  return records.map(({ flower }) => flower);
}

export async function getApprovedHistoryPage(requestedPage: number) {
  const db = getDatabase();
  const total = await db.$count(memorialHistory, approvedOnly);
  const pageCount = Math.ceil(total / pageSize);
  const page = Math.min(requestedPage, Math.max(pageCount, 1));
  const start = (page - 1) * pageSize;
  const records = total === 0 ? [] : await db.select(historyFields).from(memorialHistory)
    .where(approvedOnly)
    .orderBy(desc(memorialHistory.dateTime), desc(memorialHistory.id))
    .limit(pageSize)
    .offset(start);

  return {
    page, pageCount, start, total,
    records: records.map((record) => ({ ...record, dateTime: record.dateTime.toISOString() })),
  };
}

export type ApprovedHistoryPage = Awaited<ReturnType<typeof getApprovedHistoryPage>>;

export async function getOlderApprovedHistory(lastId: number) {
  const db = getDatabase();
  const cursor = alias(memorialHistory, "history_cursor");
  const cursorPosition = db.select({ dateTime: cursor.dateTime, id: cursor.id })
    .from(cursor).where(and(eq(cursor.id, lastId), sql`${cursor.approved}`));

  const records = await db.select(historyFields).from(memorialHistory).where(and(
    approvedOnly,
    sql`(${memorialHistory.dateTime}, ${memorialHistory.id}) < (${cursorPosition})`,
  )).orderBy(desc(memorialHistory.dateTime), desc(memorialHistory.id)).limit(pageSize + 1);

  return {
    records: records.slice(0, pageSize).map((record) => ({ ...record, dateTime: record.dateTime.toISOString() })),
    hasMore: records.length > pageSize,
  };
}
