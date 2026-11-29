"use server";

import { getOlderApprovedHistory } from "./queries";

export async function loadOlderApprovedHistory(lastId: number) {
  if (!Number.isInteger(lastId) || lastId < 1 || lastId > 2147483647) {
    return { records: [], hasMore: false };
  }

  return getOlderApprovedHistory(lastId);
}
