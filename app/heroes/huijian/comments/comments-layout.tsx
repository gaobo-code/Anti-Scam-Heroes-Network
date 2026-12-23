import type { ReactNode } from "react";
import SiteFooter from "../../../site-footer";
import SiteHeader from "../../../site-header";
import "./comment-loading.css";
import "./huijian-comments.css";

export function CommentsLayout({ children }: { children: ReactNode }) {
  const back = { href: "/heroes/huijian#comments", label: "返回徽剑详情" };
  return (
    <div className="huijian-discussion-page huijian-comments-page">
      <div className="huijian-comments-page-body">
        <SiteHeader action={back} />
        <main className="huijian-comments-container huijian-comments">
          {children}
        </main>
      </div>
      <SiteFooter action={back} />
    </div>
  );
}
