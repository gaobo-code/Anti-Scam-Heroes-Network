import type { Metadata } from "next";
import { proposalCommentsPath } from "@/lib/sentencing-proposals";

export const siteUrl = new URL("https://www.fanzhahero.com");
export const siteName = "反诈英雄网";

const memorialImage = {
  url: "/memorial-flowers.webp",
  alt: "徽剑祭奠园风景",
};

export const seoPages = {
  "/": {
    title: "反诈英雄网｜记录反诈故事，铭记每一位英雄",
    description: "反诈英雄网纪念与电信诈骗作斗争，为受害者挺身而出的人。了解徽剑（吴恺）的故事，查看徽剑案判决结果，也可以在网上祭奠园献花悼念，写下想对他说的话。",
    image: { url: "/anti-fraud-heroes-icon.webp", alt: siteName }
  },
  "/heroes/huijian": {
    title: "徽剑的生平与反诈经历",
    description: "按时间梳理民间反诈人士徽剑（吴恺）的经历，从调查缅北和柬埔寨电诈园区、实名举报刘忍团伙，到2024年11月遇害及此后的案件审理。",
    image: { url: "/wukai.webp", alt: "徽剑（吴恺）生前照片" }
  },
  "/criminals": {
    title: "徽剑案罪犯名单与判决结果",
    description: "了解徽剑（吴恺）遇害案的案发经过，查看获刑人员名单、罪名和刑期，以及一审判决与二审结果。也可查看反诈英雄网的判刑主张、支持人数和网友评论。",
    image: { url: "/anti-fraud-heroes-icon.webp", alt: siteName },
  },
  "/heroes/huijian/memorial": {
    title: "徽剑祭奠园 · 网上献花",
    description: "走进徽剑（吴恺）的网上祭奠园，在三维山水园中选一束鲜花，写下悼词，在纪念碑前鞠躬献花。追思这位与电信诈骗作斗争、为受害者发声的民间反诈人士。",
    image: memorialImage,
  },
  "/heroes/huijian/comments": {
    title: "徽剑评论区",
    description: "读完徽剑（吴恺）的反诈故事，欢迎到评论区看看网友的感想，也分享你的看法。说说哪段经历让你印象最深，或写下你想对他说的话。",
    image: { url: "/wukai.webp", alt: "徽剑（吴恺）生前照片" },
  },
  "/heroes/huijian/memorial/history": {
    title: "徽剑祭奠历史与悼词",
    description: "查看徽剑（吴恺）网上祭奠园的公开献花记录，阅读访客留下的悼词。你也可以前往祭奠园献一束花，寄托对徽剑的哀思。",
    image: memorialImage,
  },
  "/criminals/liu-ren": {
    title: "刘忍资料与柬埔寨电诈案",
    description: "了解刘忍在柬埔寨安徽商会和金贝集团的背景、在柬埔寨经营电诈园区的经过，以及2026年被押解回国的情况。",
    image: { url: "/criminals/liu-ren-1.webp", alt: "刘忍在会场的资料照片" },
  },
};

export function pageMetadata(path: keyof typeof seoPages): Metadata {
  return createPageMetadata(path, seoPages[path]);
}

export function proposalCommentsMetadata({ id, name }: { id: string; name: string }): Metadata {
  return createPageMetadata(proposalCommentsPath(id), {
    title: `判刑主张评论 · ${name}`,
    description: `了解反诈英雄网针对徽剑案相关人员「${name}」提出的判刑主张，查看支持人数及网友评论。`,
    image: seoPages["/criminals"].image,
  });
}

function createPageMetadata(path: string, { title, description, image }: {
  title: string;
  description: string;
  image: { url: string; alt: string };
}): Metadata {
  const fullTitle = path === "/" ? title : `${title}｜${siteName}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      siteName,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
