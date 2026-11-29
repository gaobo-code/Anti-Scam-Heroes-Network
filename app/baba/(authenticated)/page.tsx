import { asc, isNull } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { memorialHistory } from "@/lib/memorial-schema.mts";
import { flowers } from "../../heroes/huijian/memorial/flowers";
import { approveMemorialOffering } from "../actions";
import AddMemorialForm from "./add-memorial-form";

// This route can redirect while checking the session during navigation.
export const instant = false;

const dateTimeFormat = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export default async function DashboardPage() {
  await requireAdmin();
  const records = await getDatabase().select().from(memorialHistory)
    .where(isNull(memorialHistory.approved))
    .orderBy(asc(memorialHistory.dateTime), asc(memorialHistory.id));

  return (
    <section className="admin-memorial" aria-labelledby="admin-memorial-title">
      <header className="admin-memorial-heading">
        <h2 id="admin-memorial-title">祭奠记录审核</h2>
        <AddMemorialForm />
      </header>
      <div className="admin-review-scroll" role="region" aria-label="待审核记录列表" tabIndex={0}>
      <table className="admin-review-table" aria-label="待审核祭奠记录">
        <thead>
          <tr>
            <th scope="col">时间</th>
            <th scope="col" className="admin-review-flower">鲜花</th>
            <th scope="col" className="admin-review-tribute">悼词</th>
            <th scope="col">操作</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 && (
            <tr><td colSpan={4} className="admin-review-empty">暂无待审核记录。</td></tr>
          )}
          {records.map((record) => (
            <tr key={record.id}>
              <td><time dateTime={record.dateTime.toISOString()}>{dateTimeFormat.format(record.dateTime)}</time></td>
              <td className="admin-review-flower">{flowers.find(({ id }) => id === record.flower)?.name ?? record.flower}</td>
              <td className="admin-review-tribute">{record.tribute}</td>
              <td>
                <form action={approveMemorialOffering}>
                  <input type="hidden" name="id" value={record.id} />
                  <button type="submit">批准</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  );
}
