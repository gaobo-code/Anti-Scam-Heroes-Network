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
      <header className={`admin-review-heading flex-wrap justify-between items-center gap-3 mb-4 flex`}>
        <h2 className={`admin-review-title m-0 text-[1.25rem] font-bold`} id="admin-review-title">待审核内容</h2>
        <AddContentDialog />
      </header>
      {items.length === 0 ? <p className={`
        admin-review-empty [border:1px_dashed_var(--admin-border)] [min-block-size:308px] text-[var(--admin-muted)]
        text-center rounded-[12px] [place-items:center] px-3 grid
      `}>暂无待审核内容。</p> : (
        <ol className={`admin-review-list gap-3 m-0 p-0 [list-style:none] grid`} role="list">
          {items.map(({ source, id, dateTime, topic, body }) => (
            <li className={`
              admin-review-item [border:1px_solid_var(--admin-border)] [overflow-wrap:anywhere] bg-[#fafaff] rounded-[12px]
              max-[720.001px]:grid-cols-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)_auto] gap-y-2 gap-x-5 max-[720.001px]:p-3
              p-4 grid
            `} key={`${source}:${id}`}>
              <header className={`
                admin-review-meta whitespace-nowrap items-center gap-2.5 text-[.875rem] flex [&_time]:text-[var(--admin-muted)]
                [&_time]:flex-none
              `}>
                <span className={`admin-review-source text-[var(--admin-accent)] flex-none font-[650]`}>{sourceLabels[source]}</span>
                <span className={`admin-review-topic text-ellipsis min-w-0 font-semibold overflow-hidden`} title={topic}>{topic}</span>
                <time dateTime={dateTime.toISOString()}>{formatReviewDateTime(dateTime)}</time>
              </header>
              <p className={`admin-review-body whitespace-pre-wrap col-[1] m-0 leading-[1.65]`}>{body}</p>
              <ReviewForm source={source} id={id} />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
