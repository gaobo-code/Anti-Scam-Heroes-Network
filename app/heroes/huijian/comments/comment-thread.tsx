import { getCachedHeroComments, type HeroCommentBatch } from "@/lib/hero-comments";
import CommentList from "./comment-list";

export default async function CommentThread({ hero }: { hero: number }) {
  let comments: HeroCommentBatch;
  try {
    comments = await getCachedHeroComments(hero);
  } catch (error) {
    console.error("Failed to load comments", error);
    return <p className={`
      huijian-comments-panel [border:1px_solid_var(--case-line)]
      [background:linear-gradient(106deg,#2a222c,#24202a_60%,#1e1e27)] [--case-line:#473844] rounded-[16px] gap-3
      min-w-0 p-[clamp(16px,4vw,28px)] grid [.huijian-comments-page_&]:[--case-line:#d5ee912b]
      [.huijian-comments-page_&]:[background:linear-gradient(106deg,#272f2b,#22282a_60%,#202629)]
    `} role="alert">评论暂时无法加载，请稍后重试。</p>;
  }

  return <CommentList key={`${hero}:${comments.records.map(({ id }) => id).join(",")}`} hero={hero} initial={comments} />;
}
