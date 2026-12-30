import Image from "next/image";
import Link from "next/link";
import { Suspense, type CSSProperties, type ReactNode } from "react";
import { unstable_rethrow } from "next/navigation";
import { getProposalCommentCounts } from "@/lib/sentencing-proposal-comments";
import { proposalAnchorId, proposalCommentsPath, sentencingProposals } from "@/lib/sentencing-proposals";
import { pageMetadata } from "../seo";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import LiuRenLink from "./liu-ren-link";
import { caseReport, liuRenInvestigation } from "./sources";
import ProposalSupport from "./proposal-support";
import { verdictGroups } from "./verdicts";
import "./criminals.css";

export const metadata = pageMetadata("/criminals");

const followUpReport = "https://www.jiemian.com/article/15279448.html";
const rumorReport = "https://www.sina.cn/news/detail/5358597815141061.html";
const convictedCount = verdictGroups.reduce((total, group) => total + group.people.length, 0);

const cases = {
  liu: { ...sentencingProposals.liu, label: "罪犯一", title: <LiuRenLink from="criminals" />, statuses: ["徽剑曝光对象"] },
  major: { ...sentencingProposals.major, label: "罪犯二", title: sentencingProposals.major.name, statuses: ["策划者", "未归案"] },
  zhao: { ...sentencingProposals.zhao, label: "罪犯三", title: sentencingProposals.zhao.name, statuses: ["实际执行者"] },
  rumor: { ...sentencingProposals.rumor, label: "罪犯四", title: sentencingProposals.rumor.name, statuses: ["栽赃者", "身份未明"] },
};

type CaseSectionProps = (typeof cases)[keyof typeof cases] & {
  children: ReactNode;
  records?: ReactNode;
};

function CommentLink({ id, name, commentCount }: { id: string; name: string; commentCount?: number }) {
  return (
    <Link
      href={proposalCommentsPath(id)}
      className={`
        criminals-comment-button [.proposal-comments-heading_>_&]:cursor-pointer
        [.proposal-comments-heading_>_&]:gap-[9px] [.proposal-comments-heading_>_&]:px-4
        [.proposal-comments-heading_>_&::before]:[content:""]
        [.proposal-comments-heading_>_&::before]:[background:linear-gradient(currentColor,currentColor)_50%/2px_12px_no-repeat,linear-gradient(currentColor,currentColor)_50%/12px_2px_no-repeat]
        [.proposal-comments-heading_>_&::before]:w-3.5 [.proposal-comments-heading_>_&::before]:h-3.5
        [.proposal-comments-heading_>_&::before]:block [.proposal-comment-actions_&]:rounded-[8px]
        [.proposal-comment-actions_&]:px-[15px] [.proposal-comment-form_&:disabled]:opacity-60
        [.proposal-comment-form_&:disabled]:cursor-default min-h-11 text-[var(--case-accent)] whitespace-nowrap
        bg-[#ffbe9f13] [border:1px_solid_#a2756a] rounded-full justify-center items-center gap-[7px] py-1 px-3
        text-[.875rem] font-[650] inline-flex [&:hover:not(:disabled)]:bg-[#ffbe9f26] [&_span]:tabular-nums
        [&_span]:text-center [&_span]:bg-[#ffbe9f26] [&_span]:rounded-full [&_span]:min-w-[1.65em] [&_span]:px-1
      `}
      aria-label={commentCount === undefined ? `查看${name}的主张评论` : `查看${name}的主张评论，共 ${commentCount} 条`}
    >
      评论{commentCount !== undefined && <span>{commentCount >= 100 ? "99+" : commentCount}</span>}
    </Link>
  );
}

async function ProposalCommentsLink({ id, name }: { id: string; name: string }) {
  let commentCount: number | undefined;
  try {
    commentCount = (await getProposalCommentCounts()).get(id) ?? 0;
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof Error && error.name === "AbortError") throw error;
    console.error("Failed to load sentencing proposal comment counts", error);
  }
  return <CommentLink id={id} name={name} commentCount={commentCount} />;
}

function CaseSection({ id, legacyId, label, name, title, statuses, statements, children, records }: CaseSectionProps) {
  return (
    <section id={legacyId} aria-labelledby={`${legacyId}-title`} className={`
      criminals-card [border:1px_solid_var(--case-line)]
      [background:linear-gradient(150deg,_#222129,_var(--case-panel)_36%)] rounded-[clamp(18px,2.25vw,28px)] min-w-0
      py-[clamp(16px,2vw,28px)] px-[clamp(16px,3.5vw,42px)] scroll-mt-5 [box-shadow:0_18px_48px_#0002]
    `}>
      <header className={`
        criminals-card-heading mb-[var(--case-section-gap)] pb-[var(--case-section-gap)]
        [border-bottom:1px_solid_var(--case-line)] flex-wrap max-md:grid-cols-[minmax(0,max-content)_minmax(0,1fr)]
        justify-between max-md:items-center items-start max-md:gap-y-[7px] max-md:gap-x-2.5 gap-y-2.5 gap-x-4
        max-md:grid flex [&_h2]:tracking-[-.025em] max-md:[&_h2]:[grid-template:subgrid_/_subgrid]
        max-md:[&_h2]:[grid-area:1/1/3/-1] max-md:[&_h2]:self-stretch max-md:[&_h2]:items-center [&_h2]:m-0
        [&_h2]:text-[clamp(1.6rem,3.3vw,2.75rem)] [&_h2]:font-[750] [&_h2]:leading-[1.3] max-md:[&_h2]:grid
      `}>
        <h2 id={`${legacyId}-title`}>
          <span className={`
            criminals-card-label text-[#f3b39d] tracking-[.1em] max-md:[grid-area:1/1/2/-1] max-md:mb-0 mb-[7px]
            text-[.9375rem] block
          `}>{label}</span>
          <span className={`criminals-card-title max-md:[overflow-wrap:anywhere] max-md:[grid-area:2/1]`}>{title}</span>
        </h2>
        {statuses.length > 0 && (
          <div className={`
            criminals-statuses max-md:[flex-flow:row-reverse_wrap] max-md:[grid-area:2/2] max-md:[align-content:flex-start]
            max-md:gap-y-0 max-md:gap-x-1.5 gap-1.5 max-md:[block-size:2rem] flex max-md:overflow-hidden md:flex-wrap
            max-md:[&::before]:[content:""] max-md:[&::before]:[flex:0_0_0] max-md:[&::before]:[block-size:2rem]
            max-md:[&::before]:[margin-inline-end:-6px]
          `}>
            {statuses.map((status, index) => (
              <span key={status} className={`
                criminals-status text-[#e5ced1] max-md:[order:var(--status-order)] max-md:whitespace-nowrap bg-[#332830]
                [border:1px_solid_#52434a] rounded-full max-md:flex-none items-center gap-[7px] max-md:[block-size:2rem] py-1
                px-[11px] text-[.8125rem] font-[650] inline-flex [&::before]:[content:""] [&::before]:bg-[#ffbd9e]
                [&::before]:rounded-full [&::before]:flex-none [&::before]:w-[5px] [&::before]:h-[5px]
              `} style={{ "--status-order": statuses.length - index } as CSSProperties}>
                {status}
              </span>
            ))}
          </div>
        )}
      </header>
      <div className={`
        criminals-case-grid items-start gap-y-[var(--case-section-gap)] gap-x-[clamp(18px,_3vw,_34px)]
        max-[720.001px]:grid-cols-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)_minmax(265px,.46fr)] grid
        max-[720.001px]:[&_>_*]:[grid-area:auto/1]
      `}>
        <div className={`
          criminals-case-details [grid-area:1/1] min-w-0 [&_p]:text-[var(--case-muted)] [&_p]:mt-3.5 [&_p]:mr-0
          [&_p]:mb-0 [&_p]:ml-0 [&_p]:leading-[1.85] [&_p:first-child]:mt-0
        `}>{children}</div>
        {records}
        <div className={`
          criminals-proposal [background:linear-gradient(145deg,#3e2a30,#2c2329_78%)] [border:1px_solid_#75524e]
          rounded-[16px] [grid-area:1/2] max-[720.001px]:mt-2 p-[clamp(16px,2.2vw,25px)] [&_h3]:text-[var(--case-accent)]
          [&_h3]:tracking-[.08em] [&_h3]:[scroll-margin-block-start:clamp(128px,20svh,208px)] [&_h3]:text-[.875rem]
          [&_h3]:font-[650]
        `}>
          <div className={`criminals-proposal-heading justify-between items-center gap-2 flex`}>
            <h3 id={proposalAnchorId(legacyId)}>判刑主张</h3>
            <Suspense fallback={<CommentLink id={id} name={name} />}>
              <ProposalCommentsLink id={id} name={name} />
            </Suspense>
          </div>
          <div className={`
            criminals-proposal-text [margin-block:8px_18px] text-[clamp(1.2rem,2vw,1.45rem)] font-[750] leading-[1.5]
            [&_p_+_p]:text-[#f1d9d5] [&_p_+_p]:mt-[5px] [&_p_+_p]:text-[.9375rem] [&_p_+_p]:font-[550]
          `}>
            {statements.map((statement) => <p key={statement}>{statement}</p>)}
          </div>
          <Suspense fallback={null}>
            <ProposalSupport proposalId={id} name={label} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function VerdictTable() {
  return (
    <section className={`
      criminals-verdicts pt-[var(--case-section-gap)] [border-top:1px_solid_var(--case-line)] [grid-area:2/1/auto/-1]
      [&_h3]:mb-3.5 [&_h3]:text-[clamp(1.15rem,2.15vw,1.5rem)] [&_h3]:font-[750]
    `} aria-labelledby="verdicts-title">
      <h3 id="verdicts-title">实际判决 · 共 {convictedCount} 人</h3>
      <div className={`criminals-table-frame [border:1px_solid_var(--case-line)] bg-[#19191f] rounded-[14px] overflow-hidden`}>
        <table className={`
          criminals-table [table-layout:fixed] text-left w-full
          [&_:is(th,_td)]:[border-bottom:1px_solid_var(--case-line)] [&_:is(th,_td)]:[vertical-align:top]
          [&_:is(th,_td)]:py-[13px] [&_:is(th,_td)]:px-[clamp(10px,2.15vw,26px)] max-[460.001px]:[&_:is(th,_td)]:px-2
          [&_thead_th]:text-[var(--case-muted)] [&_thead_th]:bg-[#25232b] [&_thead_th]:text-[.875rem]
          [&_thead_th]:font-[650] max-[460.001px]:[&_thead_th:first-child]:w-[24%] [&_thead_th:first-child]:w-[20%]
          max-[460.001px]:[&_thead_th:last-child]:w-[30%] [&_thead_th:last-child]:w-[28%]
          [&_tbody:last-child_tr:last-child_>_*]:[border-bottom:0]
          max-[460.001px]:[&_tbody_th[scope="row"]]:text-[.875rem]
        `} aria-labelledby="verdicts-title">
          <thead>
            <tr>
              <th scope="col">姓名</th>
              <th scope="col">个人资料</th>
              <th scope="col">刑罚</th>
            </tr>
          </thead>
          {verdictGroups.map(({ charge, people }) => (
            <tbody key={charge}>
              <tr className={`
                criminals-charge [&_th]:text-[var(--case-accent)] [&_th]:bg-[#342730] [&_th]:font-bold [&_span]:ml-3
                [&_span]:text-[.875rem] [&_span]:font-medium
              `}>
                <th scope="rowgroup" colSpan={3}>{charge}<span>{people.length} 人</span></th>
              </tr>
              {people.map(({ name, born, origin, education, sentence, priorConviction }) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>
                    <div className={`criminals-details text-[var(--case-muted)] flex-wrap gap-y-0 gap-x-3 text-[.875rem] flex`}>
                      <span>{born}出生</span>
                      <span>{origin}人</span>
                      <span>{education}</span>
                      {priorConviction && <span>有前科</span>}
                    </div>
                  </td>
                  <td className={`criminals-sentence max-[460.001px]:text-[.875rem] font-[650]`}>{sentence}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <a className={`
        criminals-source text-[var(--case-accent)] [text-underline-offset:4px] mt-3.5 text-[.875rem]
        [text-decoration:underline_#aa7467] inline-block hover:[text-decoration-color:currentColor]
      `} href={caseReport} target="_blank" rel="noopener">来源：界面新闻对裁判文书的报道</a>
    </section>
  );
}

export default function CriminalsPage() {
  return (
    <div className={`
      criminals-page [--case-bg:#121317] [--case-panel:#1b1c22] [--case-line:#36343d] [--case-text:#fbf3ec]
      [--case-muted:#c4bbc0] [--case-accent:#ffbe9f] [--case-gutter:clamp(16px,_5vw,_72px)]
      [background:radial-gradient(ellipse_at_85%_4%,_#292127,_transparent_650px),_var(--case-bg)] min-h-svh
      text-[var(--case-text)] text-[1rem] leading-[1.75]
      [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--case-accent)]
      [&_:is(a,_button):focus-visible]:[outline-offset:4px]
    `}>
      <SiteHeader action={{ href: "/heroes/huijian#accountability", label: "返回徽剑生平" }} />

      <main className={`
        criminals-container [--case-module-gap:clamp(20px,_2.25vw,_32px)] [--case-section-gap:clamp(12px,_1.6vw,_20px)]
        gap-[var(--case-module-gap)] max-md:w-[min(1160px,_calc(100%_-_2_*_var(--case-gutter)))]
        w-[calc(min(100%,1440px)_-_10%)] py-[var(--case-module-gap)] mx-auto grid
      `}>
        <section className={`
          criminals-hero isolate
          max-[720.001px]:[background:radial-gradient(at_110%_96%,#623e3b_0%,#392831_40%,#0000_82%),#24232a]
          [background:radial-gradient(at_98%_120%,#8b5346_0%,#462a31_42%,#0000_75%),linear-gradient(115deg,#26252d,#1b1920_60%)]
          [border:1px_solid_#49383f] rounded-[clamp(18px,2.7vw,32px)] items-center
          max-[600.001px]:min-h-[calc(133.1px_+_1.18*clamp(34px,4.5vw,54px))]
          min-h-[calc(93.1px_+_1.18*clamp(34px,4.5vw,54px)_+_2*clamp(24px,3vw,38px))] py-4 px-[clamp(20px,5.8vw,74px)]
          grid relative overflow-hidden [&::before]:-z-1 [&::before]:[content:""]
          [&::before]:[background:repeating-linear-gradient(135deg,#0000_0_21px,#ffe6db13_21px_22px)]
          [&::before]:absolute [&::before]:inset-0 [&::before]:[mask-image:linear-gradient(90deg,#0000_45%,#000)]
          [&::after]:-z-1 [&::after]:[aspect-ratio:1] [&::after]:[content:""] [&::after]:[border:1px_solid_#ffd7bd54]
          [&::after]:rounded-full max-[720.001px]:[&::after]:w-[75%] [&::after]:w-[59%] [&::after]:absolute
          [&::after]:top-[53%] max-[720.001px]:[&::after]:right-[-31%] [&::after]:right-[-12%]
          [&::after]:[transform:translateY(-50%)]
          [&::after]:[box-shadow:0_0_0_32px_#ffd7bd10,0_0_0_64px_#ffd7bd0c,0_0_0_96px_#ffd7bd07] [&_h1]:tracking-[-.04em]
          [&_h1]:[margin-block:8px_0] max-md:[&_h1]:text-[clamp(3rem,8.1vw,6.75rem)] [&_h1]:text-[clamp(3rem,6vw,5rem)]
          [&_h1]:font-[850] [&_h1]:leading-[1.08] [&_h1_span]:text-[var(--case-accent)]
          [&_h1_span]:[-webkit-text-fill-color:transparent]
          [&_h1_span]:[background:linear-gradient(120deg,#ffe5c8_0%,#ffaf92_85%)_text]
        `} aria-labelledby="case-title">
          <div className={`criminals-hero-content max-w-[40rem]`}>
            <p className={`
              criminals-eyebrow text-[var(--case-accent)] tracking-[.12em] items-center gap-2.5 text-[.9375rem] font-bold
              flex [&::before]:[content:""] [&::before]:[background:currentColor] [&::before]:w-6.5 [&::before]:h-[1px]
            `}>吴恺（徽剑）遇害案</p>
            <h1 id="case-title">罪犯<span>名单</span></h1>
          </div>
        </section>

        <div className={`criminals-cases gap-[var(--case-module-gap)] grid`}>
          <CaseSection {...cases.liu}>
            <div className={`
              criminals-gallery criminals-liu-gallery [border:1px_solid_var(--case-line)] bg-[#3e333b] rounded-[14px]
              grid-cols-[repeat(2,minmax(0,1fr))] gap-0.5 h-[clamp(165px,25vw,310px)] grid overflow-hidden
              [&_a]:[cursor:zoom-in] [&_a]:bg-[#302932] [&_a]:min-w-0 [&_a]:relative [&_a]:overflow-hidden
              [&_a:focus-visible]:z-1 [&_a:focus-visible]:[outline-offset:-4px] [&_img]:object-cover
              [&_img]:[object-position:center_36%] motion-safe:[&_img]:[transition:transform_.26s]
              motion-safe:[&_a:hover_img]:[transform:scale(1.045)] [&_a:last-child_img]:[object-position:58%_32%]
            `}>
              <a href="/criminals/liu-ren-1.webp" target="_blank" rel="noopener" aria-label="在新标签页查看刘忍第一张照片原图">
                <Image src="/criminals/liu-ren-1.webp" alt="刘忍的资料照片，会场画面" loading="eager" fill sizes="(max-width: 720px) 45vw, 390px" />
              </a>
              <a href="/criminals/liu-ren-2.webp" target="_blank" rel="noopener" aria-label="在新标签页查看刘忍第二张照片原图">
                <Image src="/criminals/liu-ren-2.webp" alt="刘忍的第二张资料照片" fill sizes="(max-width: 720px) 45vw, 390px" />
              </a>
            </div>
            <p>刘忍是吴恺生前公开举报的对象。界面新闻援引公安部通报称，2016 年，刘忍等人在陈志指挥下在柬埔寨创立金贝集团。据该报道采访的在柬华商介绍，刘忍团队参与了西哈努克港金贝园区的建设和日常运营。</p>
            <p>据界面新闻采访的在柬华商和脱困人员讲述，园区收走人员的护照和手机，强迫他们每天从事诈骗 16 至 18 小时。未完成业绩的人会遭殴打，有人被电棍击打、关进水牢或被断水断粮。想离开的人被要求支付高额赎金，无人赎身且未完成业绩的人还可能被转卖到其他园区。</p>
            <a className={`
              criminals-source text-[var(--case-accent)] [text-underline-offset:4px] mt-3.5 text-[.875rem]
              [text-decoration:underline_#aa7467] inline-block hover:[text-decoration-color:currentColor]
            `} href={liuRenInvestigation} target="_blank" rel="noopener">来源：界面新闻对刘忍与金贝园区的调查</a>
          </CaseSection>

          <CaseSection {...cases.major}>
            <p>据裁定书相关报道，“少校”通过境外加密平台发布悬赏，金额从 30 万元增至 100 万元，要求逼问吴恺公众号的幕后人员并删除相关文章，向接单者提供了吴恺的住址和车牌等信息。</p>
            <p>截至二审审结，其姓名、性别及所在地点均未查实。已到案人员均未与其线下见面。</p>
            <a className={`
              criminals-source text-[var(--case-accent)] [text-underline-offset:4px] mt-3.5 text-[.875rem]
              [text-decoration:underline_#aa7467] inline-block hover:[text-decoration-color:currentColor]
            `} href={followUpReport} target="_blank" rel="noopener">来源：界面新闻对庭审的跟进报道</a>
          </CaseSection>

          <CaseSection
            {...cases.zhao}
            records={<VerdictTable />}
          >
            <div className={`
              criminals-zhao-profile max-[460.001px]:grid-cols-[minmax(0,1fr)] grid-cols-[minmax(110px,172px)_minmax(0,1fr)]
              items-start gap-[clamp(14px,2.4vw,26px)] grid
            `}>
              <div className={`
                criminals-gallery criminals-zhao-gallery [border:1px_solid_var(--case-line)] [aspect-ratio:660/774]
                rounded-[14px] max-[460.001px]:max-w-35 grid overflow-hidden [&_a]:[cursor:zoom-in] [&_a]:bg-[#302932]
                [&_a]:min-w-0 [&_a]:relative [&_a]:overflow-hidden [&_a:focus-visible]:z-1
                [&_a:focus-visible]:[outline-offset:-4px] [&_img]:object-contain [&_img]:[object-position:center_36%]
                motion-safe:[&_img]:[transition:transform_.26s] motion-safe:[&_a:hover_img]:[transform:scale(1.045)]
              `}>
                <a href="/criminals/zhao-bing.webp" target="_blank" rel="noopener" aria-label="在新标签页查看赵冰照片原图">
                  <Image src="/criminals/zhao-bing.webp" alt="赵冰的资料照片" fill sizes="(max-width: 480px) 140px, 190px" />
                </a>
              </div>
              <div>
                <p>赵冰是河南民权人。据界面新闻报道，赵冰接下悬赏后纠集多人。2024 年 11 月 10 日，团伙在广东惠州冒充警察，强行带走吴恺（徽剑）。赵冰在转运途中多次殴打吴恺，逼问其公众号的幕后人员。次日，吴恺昏迷后被遗弃在江西定南的荒山，11 月 13 日，村民发现了他的遗体。</p>
                <p>法院认定，赵冰是本案的组织者和直接致害人，其殴打行为致吴恺死亡。惠州市中级人民法院以故意伤害罪判处赵冰死刑，缓期二年执行。广东省高级人民法院于 2026 年 8 月二审维持原判。</p>
                <p>据报道，赵冰经其母亲支付了 50 万元赔偿，法院未采信相关谅解书作为量刑依据。</p>
                <a className={`
                  criminals-source text-[var(--case-accent)] [text-underline-offset:4px] mt-3.5 text-[.875rem]
                  [text-decoration:underline_#aa7467] inline-block hover:[text-decoration-color:currentColor]
                `} href={caseReport} target="_blank" rel="noopener">来源：界面新闻对案发经过和裁判文书的报道</a>
                <a className={`
                  criminals-source text-[var(--case-accent)] [text-underline-offset:4px] mt-3.5 text-[.875rem]
                  [text-decoration:underline_#aa7467] inline-block hover:[text-decoration-color:currentColor]
                `} href={followUpReport} target="_blank" rel="noopener">来源：界面新闻对二审裁定的报道</a>
              </div>
            </div>
          </CaseSection>

          <CaseSection {...cases.rumor}>
            <p>据界面新闻引述知情者说法，吴恺遇害后，有人向其支付宝账户转入 1.1 万元，并在境外平台传播收款截图，声称吴恺因敲诈勒索被警方带走。材料中的转账者及传播者身份尚未核实。</p>
            <a className={`
              criminals-source text-[var(--case-accent)] [text-underline-offset:4px] mt-3.5 text-[.875rem]
              [text-decoration:underline_#aa7467] inline-block hover:[text-decoration-color:currentColor]
            `} href={rumorReport} target="_blank" rel="noopener">来源：界面新闻发布的知情者说法</a>
          </CaseSection>
        </div>
      </main>

      <SiteFooter action={{ href: "/heroes/huijian#accountability", label: "返回徽剑生平" }} />
    </div>
  );
}
