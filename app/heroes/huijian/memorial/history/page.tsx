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
    <main className={`
      history-page [--background:#171c20] [--accent:#d5ee91] [--ink:#f1f2e9] [--muted:#b0b9b0] [--line:#ffffff19]
      [background:var(--background)] min-h-dvh text-[var(--ink)] grid-rows-[1fr_auto] leading-[1.65] grid
      [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--accent)]
      [&_:is(a,_button):focus-visible]:[outline-offset:4px]
    `}>
      <div className="history-page-body">
        <SiteHeader action={{ href: "/heroes/huijian", label: "返回徽剑生平" }} />

        <div className={`
          history-content max-[600.001px]:w-[calc(100%_-_32px)] max-md:w-[min(1120px,100%_-_64px)] w-full mx-auto
          max-[600.001px]:pt-4 max-[600.001px]:pr-0 max-[600.001px]:pb-3 max-[600.001px]:pl-0 pt-4 pr-0
          pb-[clamp(20px,3vw,40px)] pl-0 md:max-w-360 md:px-[5%]
        `}>
          <section className={`
            history-hero isolate bg-[#242e29] [border:1px_solid_#d5ee912b] max-[600.001px]:rounded-[14px] rounded-[20px]
            relative overflow-hidden [&_h1]:tracking-[.05em] [&_h1]:m-0 [&_h1]:[font-family:Songti_SC,STSong,SimSun,serif]
            [&_h1]:text-[clamp(34px,4.5vw,54px)] [&_h1]:font-bold [&_h1]:leading-[1.18]
          `} aria-labelledby="history-title">
            <div className={`
              history-landscape -z-1 max-[600.001px]:inset-0 [inset:0_0_0_26%] absolute [&_img]:object-cover
              max-[600.001px]:[&_img]:[object-position:72%_center] [&_img]:[object-position:69%_49%]
              [&_img]:[filter:saturate(.68)brightness(.83)] [&::after]:[content:""]
              max-[600.001px]:[&::after]:[background:linear-gradient(90deg,#202a25f4,#202a25bf_55%,#202a2561)]
              [&::after]:[background:linear-gradient(90deg,#242e29_0%,#242e29dc_12%,#242e2959_42%,#0000_75%)]
              [&::after]:absolute [&::after]:inset-0
            `}>
              <Image
                src="/memorial-landscape.webp"
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1440px) 67vw, 960px"
                preload
              />
            </div>
            <div className={`history-hero-copy max-[600.001px]:py-5 max-[600.001px]:px-[23px] py-[clamp(24px,3vw,38px)] px-[clamp(36px,5.4vw,61px)]`}>
              <p className={`
                history-eyebrow text-[var(--accent)] tracking-[.12em] items-center gap-2.5 mt-0 mr-0 mb-2 ml-0 text-[14px]
                font-semibold flex [&::before]:[content:""] [&::before]:[background:currentColor] [&::before]:w-5.5
                [&::before]:h-[1px]
              `}>纪念吴恺 · 徽剑</p>
              <h1 id="history-title">祭奠历史</h1>
              <Link className={`
                history-offer [background:var(--accent)] text-[#26352b] rounded-[24px] items-center gap-5.5 min-h-11.5 mt-3.5
                py-2 px-[17px] text-[14px] font-bold inline-flex hover:bg-[#e5f5bb] [&_span]:text-[19px] [&_span]:leading-[1]
              `} href="/heroes/huijian/memorial">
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
