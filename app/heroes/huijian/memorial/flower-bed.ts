import type { FlowerId } from "./flowers";

export const offeringSlotCount = 24;
export const historyFlowerLimit = 48;

export type FlowerBed = { offerings: FlowerId[]; nextSlot: number; revision: number };

export function initializeFlowerBed(newestFirst: FlowerId[]): FlowerBed {
  return newestFirst.reduceRight(offerFlower, { offerings: [], nextSlot: 0, revision: 0 });
}

export function offerFlower(bed: FlowerBed, flower: FlowerId): FlowerBed {
  const offerings = [...bed.offerings];
  offerings[bed.nextSlot] = flower;
  return { offerings, nextSlot: (bed.nextSlot + 1) % offeringSlotCount, revision: bed.revision + 1 };
}
