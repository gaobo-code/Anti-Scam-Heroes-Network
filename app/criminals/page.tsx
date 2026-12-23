import Image from "next/image";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import type { CSSProperties, ReactNode } from "react";
import { getCachedProposalSupportCounts } from "@/lib/sentencing-proposal-counts";
import { getProposalCommentCounts } from "@/lib/sentencing-proposal-comments";
import { defaultSupportCount, proposalAnchorId, proposalCommentsPath, sentencingProposals } from "@/lib/sentencing-proposals";
import { pageMetadata } from "../seo";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
import LiuRenLink from "./liu-ren-link";
import ProposalAnchorScroll from "./proposal-anchor-scroll";
import { caseReport, liuRenInvestigation } from "./sources";
import SupportButton from "./support-button";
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
  counts: ReadonlyMap<string, number>;
  commentCount?: number;
  children: ReactNode;
  records?: ReactNode;
};

function CaseSection({ id, legacyId, label, name, title, statuses, statements, children, records, counts, commentCount }: CaseSectionProps) {
  return (
    <section id={legacyId} aria-labelledby={`${legacyId}-title`} className="criminals-card">
      <header className="criminals-card-heading">
        <h2 id={`${legacyId}-title`}>
          <span className="criminals-card-label">{label}</span>
          <span className="criminals-card-title">{title}</span>
        </h2>
        {statuses.length > 0 && (
          <div className="criminals-statuses">
            {statuses.map((status, index) => (
              <span key={status} className="criminals-status" style={{ "--status-order": statuses.length - index } as CSSProperties}>
                {status}
              </span>
            ))}
          </div>
        )}
      </header>
      <div className="criminals-case-grid">
        <div className="criminals-case-details">{children}</div>
        {records}
        <div id={proposalAnchorId(legacyId)} className="criminals-proposal">
          <div className="criminals-proposal-heading">
            <h3>判刑主张</h3>
            <Link
              href={proposalCommentsPath(id)}
              className="criminals-comment-button"
              aria-label={commentCount === undefined ? `查看${name}的主张评论` : `查看${name}的主张评论，共 ${commentCount} 条`}
            >
              评论{commentCount !== undefined && <span>{commentCount >= 100 ? "99+" : commentCount}</span>}
            </Link>
          </div>
          <div className="criminals-proposal-text">
            {statements.map((statement) => <p key={statement}>{statement}</p>)}
          </div>
          <SupportButton caseId={id} caseLabel={label} initialCount={counts.get(id) ?? defaultSupportCount} />
        </div>
      </div>
    </section>
  );
}

function VerdictTable() {
  return (
    <section className="criminals-verdicts" aria-labelledby="verdicts-title">
      <h3 id="verdicts-title">实际判决 · 共 {convictedCount} 人</h3>
      <div className="criminals-table-frame">
        <table className="criminals-table" aria-labelledby="verdicts-title">
          <thead>
            <tr>
              <th scope="col">姓名</th>
              <th scope="col">个人资料</th>
              <th scope="col">刑罚</th>
            </tr>
          </thead>
          {verdictGroups.map(({ charge, people }) => (
            <tbody key={charge}>
              <tr className="criminals-charge">
                <th scope="rowgroup" colSpan={3}>{charge}<span>{people.length} 人</span></th>
              </tr>
              {people.map(({ name, born, origin, education, sentence, priorConviction }) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>
                    <div className="criminals-details">
                      <span>{born}出生</span>
                      <span>{origin}人</span>
                      <span>{education}</span>
                      {priorConviction && <span>有前科</span>}
                    </div>
                  </td>
                  <td className="criminals-sentence">{sentence}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <a className="criminals-source" href={caseReport} target="_blank" rel="noopener">来源：界面新闻对裁判文书的报道</a>
    </section>
  );
}

export default async function CriminalsPage() {
  await connection();
  let counts: ReadonlyMap<string, number>;
  const commentCountsRequest = getProposalCommentCounts().catch((error) => {
    console.error("Failed to load sentencing proposal comment counts", error);
    return null;
  });
  try {
    counts = await getCachedProposalSupportCounts();
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof Error && error.name === "AbortError") throw error;
    console.error("Failed to load sentencing proposal support counts", error);
    return (
      <main className="criminals-page">
        <div className="criminals-container">
          <h1>罪犯名单暂时无法显示</h1>
          <p role="alert">支持人数读取失败，请重新加载。</p>
          <form action="/criminals" method="get"><button className="criminals-source" type="submit">重新加载</button></form>
        </div>
      </main>
    );
  }
  const commentCounts = await commentCountsRequest;

  return (
    <div className="criminals-page">
      <SiteHeader action={{ href: "/heroes/huijian#accountability", label: "返回徽剑生平" }} />

      <main className="criminals-container">
        <section className="criminals-hero" aria-labelledby="case-title">
          <div className="criminals-hero-content">
            <p className="criminals-eyebrow">吴恺（徽剑）遇害案</p>
            <h1 id="case-title">罪犯<span>名单</span></h1>
          </div>
        </section>

        <div className="criminals-cases">
          <CaseSection {...cases.liu} counts={counts} commentCount={commentCounts ? commentCounts.get(cases.liu.id) ?? 0 : undefined}>
            <div className="criminals-gallery criminals-liu-gallery">
              <a href="/criminals/liu-ren-1.webp" target="_blank" rel="noopener" aria-label="在新标签页查看刘忍第一张照片原图">
                <Image src="/criminals/liu-ren-1.webp" alt="刘忍的资料照片，会场画面" loading="eager" fill sizes="(max-width: 720px) 45vw, 390px" />
              </a>
              <a href="/criminals/liu-ren-2.webp" target="_blank" rel="noopener" aria-label="在新标签页查看刘忍第二张照片原图">
                <Image src="/criminals/liu-ren-2.webp" alt="刘忍的第二张资料照片" fill sizes="(max-width: 720px) 45vw, 390px" />
              </a>
            </div>
            <p>刘忍是吴恺生前公开举报的对象。界面新闻援引公安部通报称，2016 年，刘忍等人在陈志指挥下在柬埔寨创立金贝集团。据该报道采访的在柬华商介绍，刘忍团队参与了西哈努克港金贝园区的建设和日常运营。</p>
            <p>据界面新闻采访的在柬华商和脱困人员讲述，园区收走人员的护照和手机，强迫他们每天从事诈骗 16 至 18 小时。未完成业绩的人会遭殴打，有人被电棍击打、关进水牢或被断水断粮。想离开的人被要求支付高额赎金，无人赎身且未完成业绩的人还可能被转卖到其他园区。</p>
            <a className="criminals-source" href={liuRenInvestigation} target="_blank" rel="noopener">来源：界面新闻对刘忍与金贝园区的调查</a>
          </CaseSection>

          <CaseSection {...cases.major} counts={counts} commentCount={commentCounts ? commentCounts.get(cases.major.id) ?? 0 : undefined}>
            <p>据裁定书相关报道，“少校”通过境外加密平台发布悬赏，金额从 30 万元增至 100 万元，要求逼问吴恺公众号的幕后人员并删除相关文章，向接单者提供了吴恺的住址和车牌等信息。</p>
            <p>截至二审审结，其姓名、性别及所在地点均未查实。已到案人员均未与其线下见面。</p>
            <a className="criminals-source" href={followUpReport} target="_blank" rel="noopener">来源：界面新闻对庭审的跟进报道</a>
          </CaseSection>

          <CaseSection
            {...cases.zhao}
            counts={counts}
            commentCount={commentCounts ? commentCounts.get(cases.zhao.id) ?? 0 : undefined}
            records={<VerdictTable />}
          >
            <div className="criminals-zhao-profile">
              <div className="criminals-gallery criminals-zhao-gallery">
                <a href="/criminals/zhao-bing.webp" target="_blank" rel="noopener" aria-label="在新标签页查看赵冰照片原图">
                  <Image src="/criminals/zhao-bing.webp" alt="赵冰的资料照片" fill sizes="(max-width: 480px) 140px, 190px" />
                </a>
              </div>
              <div>
                <p>赵冰是河南民权人。据界面新闻报道，赵冰接下悬赏后纠集多人。2024 年 11 月 10 日，团伙在广东惠州冒充警察，强行带走吴恺（徽剑）。赵冰在转运途中多次殴打吴恺，逼问其公众号的幕后人员。次日，吴恺昏迷后被遗弃在江西定南的荒山，11 月 13 日，村民发现了他的遗体。</p>
                <p>法院认定，赵冰是本案的组织者和直接致害人，其殴打行为致吴恺死亡。惠州市中级人民法院以故意伤害罪判处赵冰死刑，缓期二年执行。广东省高级人民法院于 2026 年 8 月二审维持原判。</p>
                <p>据报道，赵冰经其母亲支付了 50 万元赔偿，法院未采信相关谅解书作为量刑依据。</p>
                <a className="criminals-source" href={caseReport} target="_blank" rel="noopener">来源：界面新闻对案发经过和裁判文书的报道</a>
                <a className="criminals-source" href={followUpReport} target="_blank" rel="noopener">来源：界面新闻对二审裁定的报道</a>
              </div>
            </div>
          </CaseSection>

          <CaseSection {...cases.rumor} counts={counts} commentCount={commentCounts ? commentCounts.get(cases.rumor.id) ?? 0 : undefined}>
            <p>据界面新闻引述知情者说法，吴恺遇害后，有人向其支付宝账户转入 1.1 万元，并在境外平台传播收款截图，声称吴恺因敲诈勒索被警方带走。材料中的转账者及传播者身份尚未核实。</p>
            <a className="criminals-source" href={rumorReport} target="_blank" rel="noopener">来源：界面新闻发布的知情者说法</a>
          </CaseSection>
        </div>
        <ProposalAnchorScroll />
      </main>

      <SiteFooter action={{ href: "/heroes/huijian#accountability", label: "返回徽剑生平" }} />
    </div>
  );
}
