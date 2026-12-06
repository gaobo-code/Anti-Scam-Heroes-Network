import type { ReactNode } from "react";
import SiteFooter from "../../../site-footer";
import SiteHeader from "../../../site-header";
import CommentLoading from "./comment-loading";
import "../../criminals.css";
import "./comments.css";

export function CommentsLayout({ backHref, children }: { backHref: string; children: ReactNode }) {
  const back = { href: backHref, label: "返回判刑主张" };
  return (
    <div className="criminals-page proposal-comments-page">
      <div className="proposal-comments-page-body">
        <SiteHeader action={back} />
        <main className="criminals-container proposal-comments">
          {children}
        </main>
      </div>
      <SiteFooter action={back} />
    </div>
  );
}

export function CommentsLoadingPage() {
  return (
    <CommentsLayout backHref="/criminals">
      <header className="proposal-summary">
        <div className="proposal-summary-copy">
          <h1>判决主张</h1>
        </div>
      </header>
      <CommentLoading waiting />
    </CommentsLayout>
  );
}
