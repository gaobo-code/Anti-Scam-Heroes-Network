import { isNull } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { heroComments } from "@/lib/hero-comment-schema.mts";
import { sentencingProposalComments } from "@/lib/sentencing-proposal-schema.mts";
import { huijianCommentTopic } from "@/lib/sentencing-proposals";
import AddCommentForm from "./add-comment-form";
import ReviewCommentForm from "./review-comment-form";

export const instant = false;

const dateTimeFormat = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export default async function CommentReviewPage() {
  await requireAdmin();
  const db = getDatabase();
  const [proposals, heroes] = await Promise.all([
    db.select().from(sentencingProposalComments).where(isNull(sentencingProposalComments.approved)),
    db.select().from(heroComments).where(isNull(heroComments.approved)),
  ]);
  const records = [
    ...proposals.map(({ proposalId, ...record }) => ({ ...record, source: "proposal" as const, topic: proposalId })),
    ...heroes.map(({ hero, ...record }) => ({
      ...record, source: "hero" as const, topic: hero === huijianCommentTopic.hero ? huijianCommentTopic.name : hero,
    })),
  ].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime() || a.id - b.id);

  return (
    <section className="admin-memorial" aria-labelledby="admin-comment-review-title">
      <header className="admin-memorial-heading">
        <h2 id="admin-comment-review-title">评论审核</h2>
        <AddCommentForm />
      </header>
      <div className="admin-review-scroll" role="region" aria-label="待审核评论列表" tabIndex={0}>
        <table className="admin-review-table" aria-label="待审核评论">
          <thead>
            <tr>
              <th scope="col">时间</th>
              <th scope="col" className="admin-review-proposal">主题</th>
              <th scope="col" className="admin-review-tribute">评论内容</th>
              <th scope="col">操作</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 && (
              <tr><td colSpan={4} className="admin-review-empty">暂无待审核评论。</td></tr>
            )}
            {records.map(({ id, source, topic, body, createdAt }) => (
              <tr key={`${source}:${id}`}>
                <td><time dateTime={createdAt.toISOString()}>{dateTimeFormat.format(createdAt)}</time></td>
                <td className="admin-review-proposal">{topic}</td>
                <td className="admin-review-tribute admin-review-comment">{body}</td>
                <td><ReviewCommentForm source={source} commentId={id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
