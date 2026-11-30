export const minimumTributeLength = 8;

export function hasMinimumTributeLength(tribute: unknown) {
  return typeof tribute === "string" && Array.from(tribute.replace(/\s/g, "")).length >= minimumTributeLength;
}
