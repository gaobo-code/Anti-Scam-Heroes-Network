import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "../../../../seo";
import SiteFooter from "../../../../site-footer";
import SiteHeader from "../../../../site-header";
import HistoryRecords from "./history-records";
import { getApprovedHistoryPage } from "./queries";
import "./history.css";

export const metadata = pageMetadata("/heroes/huijian/memorial/history");

type HistorySearchParams = Promise<{ page?: string | string[] }>;

export default function MemorialHistoryPage({ searchParams }: { searchParams: HistorySearchParams }) {
  return (
    <main className="history-page">
      <div className="history-page-body">
        <SiteHeader action={{ href: "/heroes/huijian", label: "返回徽剑生平" }} />

        <div className="history-content">
          <section className="history-hero" aria-labelledby="history-title">
            <div className="history-landscape">
              <Image
                src="/memorial-landscape.webp"
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1440px) 67vw, 960px"
                preload
              />
            </div>
            <div className="history-hero-copy">
              <p className="history-eyebrow">纪念吴恺 · 徽剑</p>
              <h1 id="history-title">祭奠历史</h1>
              <Link className="history-offer" href="/heroes/huijian/memorial">
                前往献花 <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>

          <Suspense fallback={<HistoryRecords records={[]} loading />}>
            <MemorialHistoryRecords searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
      <SiteFooter action={{ href: "/heroes/huijian", label: "返回徽剑生平" }} />
    </main>
  );
}

async function MemorialHistoryRecords({ searchParams }: { searchParams: HistorySearchParams }) {
  const { page } = await searchParams;
  const number = typeof page === "string" && /^\d+$/.test(page) ? Number(page) : 1;
  const history = await getApprovedHistoryPage(Number.isSafeInteger(number) && number > 0 ? number : 1);

  const pageKey = [history.page, history.total, ...history.records.map(({ id }) => id)].join(":");
  return <HistoryRecords key={pageKey} {...history} />;
}
