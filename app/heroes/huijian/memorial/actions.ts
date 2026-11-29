"use server";

import { saveMemorialOffering } from "@/lib/save-memorial-offering";

export async function recordMemorialOffering(flower: string, tribute: string) {
  return saveMemorialOffering(flower, tribute, null);
}
