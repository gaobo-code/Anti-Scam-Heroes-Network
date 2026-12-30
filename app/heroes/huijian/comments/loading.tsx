import "./huijian-comments.css";
import PageLoading from "../../../page-loading";

export default function Loading() {
  return (
    <PageLoading className={`
      huijian-discussion-page huijian-route-loading [--case-bg:#121317] [--case-panel:#1b1c22] [--case-line:#36343d]
      [--case-text:#fbf3ec] [--case-muted:#c4bbc0] [--case-accent:#ffbe9f] [--case-gutter:clamp(16px,_5vw,_72px)]
      [background:radial-gradient(ellipse_at_85%_4%,_#292127,_transparent_650px),_var(--case-bg)] min-h-svh
      text-[var(--case-text)] text-[1rem] leading-[1.75]
      [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--case-accent)]
      [&_:is(a,_button):focus-visible]:[outline-offset:4px]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-bg:#171c20]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-panel:#22282a]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-line:#d5ee9133]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-text:#f1f2e9]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-muted:#b3bbb6]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[--case-accent:#d5ee91]
      [&:is(.huijian-comments-page,_.huijian-route-loading)]:[background:radial-gradient(ellipse_at_85%_4%,_#29362c,_transparent_650px),_var(--case-bg)]
    `} label="正在加载徽剑评论" />
  );
}
