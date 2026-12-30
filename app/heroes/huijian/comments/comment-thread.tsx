import { getCachedHeroComments, type HeroCommentBatch } from "@/lib/hero-comments";
import CommentList from "./comment-list";

export default async function CommentThread({ hero }: { hero: number }) {
  let comments: HeroCommentBatch;
  try {
    comments = await getCachedHeroComments(hero);
  } catch (error) {
    console.error("Failed to load comments", error);
    return <p className="huijian-comments-panel" role="alert">评论暂时无法加载，请稍后重试。</p>;
  }

  return <CommentList key={`${hero}:${comments.records.map(({ id }) => id).join(",")}`} hero={hero} initial={comments} />;
}
