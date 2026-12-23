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
    title: "反诈英雄网",
    description: "反诈英雄网记录那些挺身揭露电信诈骗、为受害者发声的人。他们直面威胁与暴力，有人因此付出了生命。我们记录他们的故事，因为他们不该被遗忘。",
    image: { url: "/anti-fraud-heroes-icon.webp", alt: siteName }
  },
  "/heroes/huijian": {
    title: "徽剑反诈经历",
    description: "记录吴恺生前的反诈经历。他持续搜集并公开缅北、柬埔寨等地电诈园区的线索，实名举报刘忍团伙，并拒绝高价删帖的要求，在2024年11月，被犯罪分子杀害。",
    image: { url: "/wukai.webp", alt: "徽剑（吴恺）生前照片" }
  },
  "/criminals": {
    title: "徽剑案罪犯名单",
    description: "记录徽剑案的罪犯名单、罪名及判决结果，并列出反诈英雄网对相关人员的判刑主张。",
    image: { url: "/anti-fraud-heroes-icon.webp", alt: siteName },
  },
  "/heroes/huijian/memorial": {
    title: "徽剑祭奠园",
    description: "在吴恺的线上祭奠园献上一束花，写下悼词，纪念这位为揭露电信诈骗而站出来的民间反诈人士。",
    image: memorialImage,
  },
  "/heroes/huijian/comments": {
    title: "徽剑评论",
    description: "查看和发表关于徽剑（吴恺）的评论，留下你的感想。",
    image: { url: "/wukai.webp", alt: "徽剑（吴恺）生前照片" },
  },
  "/heroes/huijian/memorial/history": {
    title: "徽剑祭奠历史",
    description: "查看吴恺的线上祭奠园的祭奠历史，包括献花记录与悼词。",
    image: memorialImage,
  },
  "/criminals/liu-ren": {
    title: "罪犯刘忍资料",
    description: "刘忍曾任柬埔寨安徽商会会长，参与创立金贝集团，自2020年起在柬埔寨经营电诈园区，实施电信网络诈骗，在2026年被押解回国。",
    image: { url: "/criminals/liu-ren-1.webp", alt: "刘忍在会场的资料照片" },
  },
};

export function pageMetadata(path: keyof typeof seoPages): Metadata {
  return createPageMetadata(path, seoPages[path]);
}

export function proposalCommentsMetadata({ id, name }: { id: string; name: string }): Metadata {
  return createPageMetadata(proposalCommentsPath(id), {
    title: "判刑主张评论",
    description: `查看反诈英雄网针对「${name}」提出的判刑主张、支持人数及相关评论。`,
    image: seoPages["/criminals"].image,
  });
}

function createPageMetadata(path: string, { title, description, image }: {
  title: string;
  description: string;
  image: { url: string; alt: string };
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      siteName,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [image],
    },
  };
}
