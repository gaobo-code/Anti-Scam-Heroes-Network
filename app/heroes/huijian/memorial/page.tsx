import type { Viewport } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { pageMetadata } from "../../../seo";
import SiteHeader from "../../../site-header";
import type { FlowerId } from "./flowers";
import { getRecentMemorialFlowers } from "./history/queries";
import MemorialExperience from "./memorial-experience";
import { memorialPortraitSrc } from "./memorial-portrait";

export const metadata = pageMetadata("/heroes/huijian/memorial");

export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export default function MemorialPage() {
  return <main className="memorial-page">
    <link rel="preload" as="image" href={memorialPortraitSrc} fetchPriority="high" />
    <SiteHeader action={{ href: "/heroes/huijian", label: "返回徽剑生平" }} overlay />
    <Suspense fallback={<div className="memorial-world memorial-world-3d" aria-busy="true">
      <div className="webgl-fallback" />
    </div>}>
      <MemorialWithHistory />
    </Suspense>
    <p className="memorial-footnote">愿每一份微小的纪念，都成为抵抗遗忘的力量。</p>
  </main>;
}

async function MemorialWithHistory() {
  await connection();
  let initialFlowers: FlowerId[] = [];
  try {
    initialFlowers = await getRecentMemorialFlowers();
  } catch {
    console.error("Could not load recent memorial flowers.");
  }
  return <MemorialExperience initialFlowers={initialFlowers} />;
}
