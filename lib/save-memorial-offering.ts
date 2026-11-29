import "server-only";

import { flowers } from "@/app/heroes/huijian/memorial/flowers";
import { getDatabase } from "./db";
import { memorialHistory } from "./memorial-schema.mts";

export async function saveMemorialOffering(flower: unknown, tribute: unknown, approved: true | null) {
  if (typeof flower !== "string" || !flowers.some(({ id }) => id === flower) || typeof tribute !== "string") {
    return "请选择鲜花并填写悼词。";
  }

  const text = tribute.trim();
  if (!text || text.length > 40) return "请填写 40 字以内的悼词。";

  try {
    await getDatabase().insert(memorialHistory).values({ flower, tribute: text, approved });
  } catch {
    return "祭奠记录保存失败，请重试。";
  }
}
