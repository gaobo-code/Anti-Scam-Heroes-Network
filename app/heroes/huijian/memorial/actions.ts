"use server";

import { saveMemorialOffering } from "@/lib/save-memorial-offering";
import { getRecentMemorialFlowers } from "./history/queries";
import { hasMinimumTributeLength, minimumTributeLength } from "./tribute-length";

export async function loadMemorialFlowers() {
  return getRecentMemorialFlowers();
}

export async function recordMemorialOffering(flower: string, tribute: string) {
  if (!hasMinimumTributeLength(tribute)) return `请填写至少 ${minimumTributeLength} 字的悼词。`;
  return saveMemorialOffering(flower, tribute, null);
}
