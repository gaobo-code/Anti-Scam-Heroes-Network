"use server";

import { getApprovedHistoryPage, getOlderApprovedHistory } from "./queries";

export async function loadApprovedHistoryPage(page: number) {
  return getApprovedHistoryPage(Number.isSafeInteger(page) && page > 0 ? page : 1);
}

export async function loadOlderApprovedHistory(lastId: number) {
  if (!Number.isInteger(lastId) || lastId < 1 || lastId > 2147483647) {
    return { records: [], hasMore: false };
  }

  return getOlderApprovedHistory(lastId);
}
