import assert from "node:assert/strict";
import test from "node:test";
import { initializeFlowerBed, offerFlower } from "./flower-bed.ts";

test("fills 24 slots, then replaces slots in order without shifting the rest", () => {
  let bed = { offerings: [], nextSlot: 0, revision: 0 };
  for (let i = 0; i < 24; i++) bed = offerFlower(bed, "chrysanthemum");
  const full = bed;
  assert.equal(bed.nextSlot, 0);
  bed = offerFlower(bed, "lily");
  assert.equal(bed.offerings.length, 24);
  assert.equal(bed.offerings[0], "lily");
  assert.equal(full.offerings[0], "chrysanthemum");
  bed = offerFlower(bed, "sunflower");
  assert.deepEqual(bed.offerings.slice(0, 3), ["lily", "sunflower", "chrysanthemum"]);
  assert.equal(bed.nextSlot, 2);
  for (let i = 2; i < 24; i++) bed = offerFlower(bed, "lily");
  assert.equal(bed.nextSlot, 0);
  bed = offerFlower(bed, "pink-rose");
  assert.equal(bed.offerings[0], "pink-rose");
  assert.equal(bed.offerings[1], "sunflower");
  assert.equal(bed.revision, 49);
});

test("continues from the saved cursor after reloading, even for the same flower", () => {
  const saved = { offerings: Array(24).fill("lily"), nextSlot: 7, revision: 0 };
  const bed = offerFlower(JSON.parse(JSON.stringify(saved)), "lily");
  assert.equal(bed.nextSlot, 8);
  assert.equal(bed.revision, 1);
  assert.equal(bed.offerings.length, 24);
});

test("history fills the original slots chronologically and a live offering uses the next free slot", () => {
  const bed = initializeFlowerBed(["lily", "chrysanthemum"]);
  assert.deepEqual(bed.offerings, ["chrysanthemum", "lily"]);
  assert.deepEqual(offerFlower(bed, "pink-rose").offerings, ["chrysanthemum", "lily", "pink-rose"]);
});

test("history wraps at 24 and live offerings resume at the next slot", () => {
  const older = Array(24).fill("chrysanthemum");
  const partial = initializeFlowerBed(["lily", ...older]);
  assert.equal(partial.nextSlot, 1);
  assert.deepEqual(partial.offerings, ["lily", ...older.slice(1)]);
  assert.deepEqual(offerFlower(partial, "pink-rose").offerings, ["lily", "pink-rose", ...older.slice(2)]);

  const latest = ["sunflower", ...Array(23).fill("lily")];
  const full = initializeFlowerBed([...latest, ...older]);
  assert.equal(full.nextSlot, 0);
  assert.deepEqual(full.offerings, [...latest].reverse());
  assert.deepEqual(offerFlower(full, "pink-rose").offerings, ["pink-rose", ...Array(22).fill("lily"), "sunflower"]);
});
