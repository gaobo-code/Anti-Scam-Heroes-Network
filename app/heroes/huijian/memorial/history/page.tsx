import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { userAgent } from "next/server";
import { Suspense } from "react";
import { pageMetadata } from "../../../../seo";
import SiteFooter from "../../../../site-footer";
import SiteHeader from "../../../../site-header";
import { HistoryLoading, HistoryResults } from "./history-results";
import MobileHistoryRecords from "./mobile-history-records";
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

          <Suspense fallback={<HistoryLoading waiting />}>
            <MemorialHistoryRecords searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
      <SiteFooter action={{ href: "/heroes/huijian", label: "返回徽剑生平" }} />
    </main>
  );
}

async function MemorialHistoryRecords({ searchParams }: { searchParams: HistorySearchParams }) {
  const [{ page }, requestHeaders] = await Promise.all([searchParams, headers()]);
  const number = typeof page === "string" && /^\d+$/.test(page) ? Number(page) : 1;
  const requestedPage = Number.isSafeInteger(number) && number > 0 ? number : 1;
  const { device, isBot } = userAgent({ headers: requestHeaders });
  const isMobile = requestHeaders.get("sec-ch-ua-mobile") === "?1" ||
    device.type === "mobile" || device.type === "tablet";

  if (isMobile && !isBot) return <MobileHistoryRecords key={requestedPage} page={requestedPage} />;

  return (
    <Suspense fallback={<HistoryLoading />}>
      <ServerHistoryRecords page={requestedPage} />
    </Suspense>
  );
}

async function ServerHistoryRecords({ page }: { page: number }) {
  return <HistoryResults history={await getApprovedHistoryPage(page)} />;
}
