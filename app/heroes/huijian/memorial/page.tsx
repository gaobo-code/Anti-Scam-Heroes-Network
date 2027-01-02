import type { Viewport } from "next";
import "./memorial.css";
import { pageMetadata } from "../../../seo";
import SiteHeader from "../../../site-header";
import MemorialExperience from "./memorial-experience";
import { memorialPortraitSrc } from "./memorial-portrait";

export const metadata = pageMetadata("/heroes/huijian/memorial");
export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export default function MemorialPage() {
  return <main className={`
    memorial-page relative min-h-screen overflow-x-hidden bg-[#142b25] text-[#f7f1df] max-xl:fixed max-xl:inset-x-0
    max-xl:top-[var(--text-dialog-viewport-top,0px)] max-xl:h-[var(--text-dialog-viewport-height,100dvh)] max-xl:min-h-0
    max-xl:overflow-hidden
  `}>
    <link rel="preload" as="image" href={memorialPortraitSrc} fetchPriority="high" />
    <SiteHeader action={{ href: "/heroes/huijian", label: "返回徽剑生平" }} overlay />
    <MemorialExperience />
    <p className={`
      memorial-footnote relative z-5 m-0 bg-[#11251f] px-8 py-7.5 text-center text-[13px] leading-[1.5] font-bold
      tracking-[.2em] text-[#b8c9c0] max-xl:hidden
    `}>愿每一份微小的纪念，都成为抵抗遗忘的力量。</p>
  </main>;
}
