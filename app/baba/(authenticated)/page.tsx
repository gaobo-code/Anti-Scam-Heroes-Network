import { isNull } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { heroComments } from "@/lib/hero-comment-schema.mts";
import { memorialHistory } from "@/lib/memorial-schema.mts";
import { sentencingProposalComments } from "@/lib/sentencing-proposal-schema.mts";
import { findSentencingProposal, huijianCommentTopic } from "@/lib/sentencing-proposals";
import { flowers } from "@/app/heroes/huijian/memorial/flowers";
import AddContentDialog from "./add-content-dialog";
import type { ReviewSource } from "./review-actions";
import ReviewForm from "./review-form";

// This route can redirect while checking the session during navigation.
export const instant = false;

const dateTimeFormat = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function formatReviewDateTime(dateTime: Date) {
  const { month, day, hour, minute } = Object.fromEntries(
    dateTimeFormat.formatToParts(dateTime).map(({ type, value }) => [type, value]),
  );
  return `${month}-${day} ${hour}:${minute}`;
}

const sourceLabels = {
  memorial: "祭奠记录",
  proposal: "判刑主张评论",
  hero: "英雄评论",
};

type ReviewItem = {
  source: ReviewSource;
  id: number;
  dateTime: Date;
  topic: string;
  body: string;
};

export default async function ContentReviewPage() {
  await requireAdmin();
  const db = getDatabase();
  const [offerings, proposals, heroes] = await Promise.all([
    db.select().from(memorialHistory).where(isNull(memorialHistory.approved)),
    db.select().from(sentencingProposalComments).where(isNull(sentencingProposalComments.approved)),
    db.select().from(heroComments).where(isNull(heroComments.approved)),
  ]);

  const items: ReviewItem[] = [
    ...offerings.map(({ id, dateTime, flower, tribute }): ReviewItem => ({
      source: "memorial", id, dateTime, body: tribute,
      topic: flowers.find(({ id }) => id === flower)?.name ?? flower,
    })),
    ...proposals.map(({ id, createdAt, proposalId, body }): ReviewItem => ({
      source: "proposal", id, dateTime: createdAt, body,
      topic: findSentencingProposal(proposalId)?.name ?? `主张 #${proposalId}`,
    })),
    ...heroes.map(({ id, createdAt, hero, body }): ReviewItem => ({
      source: "hero", id, dateTime: createdAt, body,
      topic: hero === huijianCommentTopic.hero ? huijianCommentTopic.name : `英雄 #${hero}`,
    })),
  ];
  items.sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime() ||
    a.source.localeCompare(b.source) || a.id - b.id);

  return (
    <section aria-labelledby="admin-review-title">
      <header className="admin-review-heading">
        <h2 className="admin-review-title" id="admin-review-title">待审核内容</h2>
        <AddContentDialog />
      </header>
      {items.length === 0 ? <p className="admin-review-empty">暂无待审核内容。</p> : (
        <ol className="admin-review-list" role="list">
          {items.map(({ source, id, dateTime, topic, body }) => (
            <li className="admin-review-item" key={`${source}:${id}`}>
              <header className="admin-review-meta">
                <span className="admin-review-source">{sourceLabels[source]}</span>
                <span className="admin-review-topic" title={topic}>{topic}</span>
                <time dateTime={dateTime.toISOString()}>{formatReviewDateTime(dateTime)}</time>
              </header>
              <p className="admin-review-body">{body}</p>
              <ReviewForm source={source} id={id} />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
