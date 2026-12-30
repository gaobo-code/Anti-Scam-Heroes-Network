import Image from "next/image";
import Link from "next/link";
import LiuRenLink from "../../criminals/liu-ren-link";
import QqGroup from "../../qq-group";
import { pageMetadata } from "../../seo";
import SiteFooter from "../../site-footer";
import SiteHeader from "../../site-header";
import "../../home.css";

export const metadata = pageMetadata("/heroes/huijian");
const timeline = [
  { year: "2023", title: "开始调查电诈园区", text: "徽剑开始关注缅北、柬埔寨等地的电诈园区，搜集线索、整理证据，并通过个人平台持续披露调查发现。" },
  {
    year: "2024.08",
    title: <>实名举报<LiuRenLink from="huijian" />团伙</>,
    text: "徽剑实名举报刘忍团伙并公开线索。刘忍团队随即派人私下开出高价，试图让他删帖撤稿，遭徽剑拒绝。",
  },
  { year: "2024.10", title: "针对徽剑的悬赏", text: "一名代号“少校”的境外人员通过加密软件悬赏杀害徽剑。赏金最初为30万元，后来增至100万元。" },
  { year: "2024.11.09", title: "最后一条朋友圈", text: "徽剑发布了生前最后一条朋友圈，明确表示，谢绝公关游说，只接受线索对接和官方沟通。" },
  { year: "2024.11.10", title: "在惠州被强行带走", text: "几名嫌疑人在广东惠州一处停车场冒充警察，将徽剑强行带走。他随后被转移到外省，并遭到严刑逼供。" },
  { year: "2024.11.11", title: "徽剑遇害", text: "徽剑在一处偏僻的山林中遭赵冰伤害身亡。赵冰用枯草遮盖遗体，随后与同伙离开现场。" },
  { year: "2024.11", title: "警方抓获境内涉案人员", text: "案发后半个月内，警方抓获赵冰等14名境内涉案人员。" },
  { year: "2025", title: "遇害后遭诬陷", text: "有人向徽剑的支付宝账户转账1.1万元，试图将这笔钱伪装成敲诈勒索所得。境外网络平台随后出现谣言，声称他因涉嫌敲诈而被捕。" },
  { year: "2025.12", title: "惠州中院一审宣判", text: "惠州中院以故意伤害罪判处赵冰死刑，缓期二年执行。其余13名被告人分别被判处一年三个月至八年不等的有期徒刑。" },
  { year: "2026.08", title: "广东高院二审维持原判", text: "广东高院二审裁定驳回上诉，维持原判。" },
];

export default function HuijianPage() {
  return (
    <main className={`
      landing biography [--night:#171c20] [--lime:#d5ee91] [--soft:#b3bbb6] text-[#f1f2e9] [background:var(--night)]
      [font-family:Microsoft_YaHei,PingFang_SC,sans-serif] text-[16px] leading-[1.7] overflow-x-clip
      [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--lime)]
      [&_:is(a,_button):focus-visible]:[outline-offset:6px] motion-reduce:[&_*]:scroll-auto
      motion-reduce:[&_*]:[transition:none]!
    `}>
      <SiteHeader action={{ href: "/", label: "返回首页" }} showFriendlyLinks showQqGroup />
      <div className={`bio-container max-[540.001px]:w-[88%] w-[90%] max-w-324 m-auto`}>
        <div className={`
          bio-breadcrumb text-[var(--soft)] [border-top:1px_solid_#ffffff20] gap-4 pt-5.5 text-[13px] flex
          [&_a:hover]:text-[var(--lime)]
        `}><Link href="/">首页</Link><span aria-hidden="true">/</span><span>铭记英雄 · 001</span></div>
        <section className={`
          bio-hero max-[750.001px]:grid-cols-[1fr] max-[1050.001px]:grid-cols-[1.1fr_1fr]
          grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center max-[750.001px]:gap-9 max-[1050.001px]:gap-[5%] gap-[9%]
          max-[750.001px]:pt-10 max-[750.001px]:pr-0 max-[750.001px]:pb-[55px] max-[750.001px]:pl-0 pt-15 pr-0 pb-19 pl-0
          grid [&_h1]:tracking-[-.04em] [&_h1]:whitespace-nowrap [&_h1]:flex-wrap [&_h1]:items-baseline [&_h1]:gap-y-2
          [&_h1]:gap-x-[clamp(18px,2.2vw,34px)] [&_h1]:m-0 [&_h1]:text-[clamp(56px,7.6vw,112px)] [&_h1]:font-bold
          [&_h1]:leading-[1.1] [&_h1]:flex max-md:[.bio-container_>_&]:[padding-block-end:22px]
        `} aria-labelledby="bio-title">
          <div className="bio-hero-copy">
            <p className={`
              bio-eyebrow text-[var(--soft)] tracking-[.12em] mt-0 mr-0 mb-4.5 ml-0
              max-[750.001px]:[font:11px/1.6_Arial,sans-serif] [font:13px/1.6_Arial,sans-serif]
              min-[751px]:[.bio-hero-copy_&]:mb-5.5
            `}>THE COURAGE TO SPEAK OUT</p>
            <h1 id="bio-title">
              <span>吴恺</span>{" "}
              <span className={`bio-title-alias text-[var(--lime)] tracking-[.06em] text-[clamp(24px,3vw,44px)] font-medium leading-[1.1]`}>徽剑</span>
            </h1>
            <p className={`
              bio-headline mt-7.5 mr-0 mb-5 ml-0 max-[540.001px]:text-[26px] max-[750.001px]:text-[30px]
              text-[clamp(25px,2.5vw,36px)] font-medium leading-[1.6] [&>span]:text-[var(--lime)]
              min-[751px]:[.bio-hero-copy_&]:[margin-block:34px_24px]
            `}>他揭开黑暗，<br />我们<span>记住他的名字。</span></p>
            <p className={`bio-intro text-[var(--soft)] m-0 text-[16px] leading-[2]`}>因揭露电诈犯罪，遭犯罪集团报复杀害。<br />一个为受害者发声、与罪恶抗争的普通人，<br className={`bio-desktop-break max-[540.001px]:hidden`} />不该被遗忘。</p>
            <div className={`
              bio-actions grid-cols-[repeat(2,minmax(0,1fr))] max-[540.001px]:gap-2 gap-7 w-fit max-w-full mt-7 grid
              min-[751px]:[.bio-hero-copy_&]:mt-8.5 [&_>_a]:whitespace-nowrap [&_>_a]:justify-center [&_>_a]:items-center
              [&_>_a]:min-h-12.5 [&_>_a]:flex
            `}>
              <Link className={`
                bio-memorial-link [background:var(--lime)] text-[#26352b] py-2.5 px-6 rounded-[30px] max-[540.001px]:gap-2
                gap-7 max-[540.001px]:px-3 max-[540.001px]:text-[15px] text-[16px] font-semibold hover:bg-[#e4f6b7]
                [&>span]:text-[23px]
              `} href="/heroes/huijian/memorial">祭奠徽剑 <span aria-hidden="true">↗</span></Link>
              <Link className={`
                bio-history-link text-[#f0f3e6] pt-2 pr-[13px] pb-2 pl-2.5
                [background:#242d25_linear-gradient(#f0ffc30d,#0000)] [border:1px_solid_#68794d] rounded-[30px]
                max-[320.001px]:gap-1 max-[540.001px]:gap-1.5 gap-[11px] max-[320.001px]:px-1
                min-[320.001px]:max-[540.001px]:px-2 max-[540.001px]:text-[15px] text-[16px] font-semibold
                [transition:background-color_.2s,border-color_.2s,color_.2s]
                [box-shadow:inset_0_1px_#f0ffc317,0_4px_12px_#00000029] [&:is(:hover,:focus-visible)]:text-[#f5ffe1]
                [&:is(:hover,:focus-visible)]:bg-[#35442d] [&:is(:hover,:focus-visible)]:[border-color:#a2ba70]
                active:bg-[#2a3528]
              `} href="/heroes/huijian/memorial/history">
                <span className={`
                  bio-history-icon max-[540.001px]:w-6.5 w-8 max-[540.001px]:h-6.5 h-8 text-[var(--lime)]
                  [background:linear-gradient(160deg,#d5ee912e,#d5ee9112)] rounded-full flex-none [place-items:center] grid
                  relative [box-shadow:inset_0_0_0_1px_#d5ee9133] [&::before]:[content:""] [&::before]:[border:1.5px_solid]
                  [&::before]:rounded-full [&::before]:w-4 [&::before]:h-4 [&::after]:[content:""] [&::after]:[border:0_solid]
                  [&::after]:[border-width:0_0_1.5px_1.5px] [&::after]:w-[5px] [&::after]:h-[7px] [&::after]:absolute
                  max-[540.001px]:[&::after]:top-[7px] [&::after]:top-2.5 max-[540.001px]:[&::after]:left-3
                  [&::after]:left-[15px]
                `} aria-hidden="true" />
                祭奠历史
                <span className={`
                  bio-history-arrow max-[320.001px]:w-[13px] w-5 h-5 text-[var(--lime)] flex-none [place-items:center]
                  max-[320.001px]:pl-0.5 pl-[5px] grid [&::after]:[content:""] [&::after]:[border:1.5px_solid]
                  [&::after]:[border-width:1.5px_1.5px_0_0] [&::after]:w-[7px] [&::after]:h-[7px]
                  [&::after]:[transform:rotate(45deg)]
                `} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className={`
            bio-profile text-[#e9eddf] isolate [background:linear-gradient(145deg,#292e33,#20252a)]
            [border:1px_solid_#ffffff1c] [border-radius:3px_24px_24px] max-[750.001px]:w-full max-[750.001px]:max-w-[none]
            max-[380.001px]:p-5.5 max-[750.001px]:p-7 max-[751px]:p-7.5 max-[1050.001px]:p-6 p-7.5 relative
            [box-shadow:0_22px_55px_#0000001c] [&::before]:[content:""] [&::before]:[background:var(--lime)]
            [&::before]:w-14.5 [&::before]:h-[3px] [&::before]:absolute [&::before]:top-[-1px] [&::before]:left-7.5
          `} aria-label="徽剑的人物资料"><div className={`
            bio-profile-top text-[#c4c8cc] tracking-[.06em] justify-between items-center mb-0 text-[13px] flex
            [&>span:last-child]:text-[var(--lime)] [&>span:last-child]:text-[30px] [&>span:last-child]:leading-[1]
            [&_b]:text-[#aeb4b9] [&_b]:ml-2 [&_b]:[font:400_13px/1.6_Arial,sans-serif]
          `}><span>人物档案 <b>/ 001</b></span><span className={`
            bio-profile-emblem [.bio-profile-top_&]:w-10 [.bio-profile-top_&]:h-10 [.bio-profile-top_&]:text-[var(--lime)]
            [.bio-profile-top_&]:[border:1px_solid_#d5ee9133] [.bio-profile-top_&]:rounded-full
            [.bio-profile-top_&]:[place-items:center] [.bio-profile-top_&]:text-[25px] [.bio-profile-top_&]:grid
          `} aria-hidden="true">✳</span></div><div className={`
            bio-profile-person items-center max-[380.001px]:gap-4.5 max-[751px]:gap-6.5 max-[1050.001px]:gap-4.5 gap-6.5
            max-[750.001px]:mt-6 mt-7 pb-6.5 flex [&_strong]:mb-3 max-[540.001px]:[&_strong]:text-[32px]
            max-[1050.001px]:[&_strong]:text-[28px] [&_strong]:text-[32px] [&_strong]:block [&>div>span]:text-[var(--soft)]
            [&>div>span]:mt-[5px] [&>div>span]:text-[14px] [&>div>span]:block
          `}><div className={`
            bio-photo [border:4px_solid_#ffffff12] rounded-[4px] shrink-0 max-[380.001px]:w-24 max-[751px]:w-32
            max-[1050.001px]:w-[105px] w-32 max-[380.001px]:h-31 max-[751px]:h-39 max-[1050.001px]:h-33 h-39 relative
            overflow-hidden [box-shadow:6px_6px_#0002] [&_img]:object-cover [&_img]:[object-position:center_30%]
            [&_img]:[filter:none]
          `}><Image src="/wukai.webp" alt="徽剑（吴恺）生前照片" fill sizes="(max-width: 540px) 112px, 144px" preload /></div><div className={`
            bio-profile-identity min-w-0 [&_:is(.bio-profile-role,.bio-profile-romanization)]:[transform:translate(2px)]
            [.bio-profile-person_&_strong]:text-[#f1f2ed] [.bio-profile-person_&_strong]:tracking-[.12em]
            [.bio-profile-person_&_strong]:mt-[13px] [.bio-profile-person_&_strong]:mr-0
            [.bio-profile-person_&_strong]:mb-1.5 [.bio-profile-person_&_strong]:ml-0
            max-[380.001px]:[.bio-profile-person_&_strong]:text-[32px]
            max-[751px]:[.bio-profile-person_&_strong]:text-[38px]
            max-[1050.001px]:[.bio-profile-person_&_strong]:text-[32px] [.bio-profile-person_&_strong]:text-[38px]
            [.bio-profile-person_&_strong]:font-semibold [.bio-profile-person_&_strong]:leading-[1.3]
          `}><span className={`
            bio-profile-role [.bio-profile-person_.bio-profile-identity_&]:text-[var(--lime)]
            [.bio-profile-person_.bio-profile-identity_&]:m-0 [.bio-profile-person_.bio-profile-identity_&]:text-[13px]
          `}>民间反诈人士</span><strong>吴恺</strong><span className={`
            bio-profile-romanization [.bio-profile-identity_&]:text-[#b9bec3] [.bio-profile-identity_&]:tracking-[.05em]
            [.bio-profile-identity_&]:[word-spacing:.22em] [.bio-profile-identity_&]:m-0
            [.bio-profile-identity_&]:[font:500_13px/1.4_Arial,sans-serif]
          `}>WU KAI</span></div></div><dl className={`
            bio-facts m-0 [&>div]:[border-color:#ffffff16] [&>div]:[border-top-style:solid] [&>div]:[border-top-width:1px]
            max-[380.001px]:[&>div]:grid-cols-[68px_minmax(0,1fr)] [&>div]:grid-cols-[80px_minmax(0,1fr)]
            max-[380.001px]:[&>div]:gap-2.5 [&>div]:gap-3 [&>div]:py-3.5 [&>div]:px-0 [&>div]:text-[14px] [&>div]:grid
            [&_dt]:text-[#adb4bb] [&_dt]:text-[13px] [&_dd]:text-[#e2e5e7] [&_dd]:m-0 [&_dd]:text-[14px]
          `}><div><dt>故乡</dt><dd>安徽 · 安庆</dd></div><div><dt>早年经历</dt><dd>在深圳从事互联网行业</dd></div><div><dt>离世时间</dt><dd>2024 年 11 月</dd></div></dl><div className={`
            bio-profile-dedication [border-top:1px_solid_#ffffff1c] items-start gap-[13px] mt-3 pt-5.5 flex
            [&>span]:text-[var(--lime)] [&>span]:[font:48px/.9_Georgia,serif] [&_p]:text-[#b7bec4] [&_p]:m-0
            [&_p]:text-[14px] [&_p]:leading-[1.95] [&_strong]:text-[#dee2e5] [&_strong]:font-normal
          `}><span aria-hidden="true">“</span><p>一次次发声，一个人的坚持。<br /><strong>为素不相识的人，选择站出来。</strong></p></div></aside>
        </section>
        <QqGroup placement="content" />
        <section className={`
          bio-chapter bio-introduction [border-top:1px_solid_#ffffff20] max-[750.001px]:grid-cols-[1fr]
          max-[1050.001px]:grid-cols-[170px_minmax(0,1fr)] grid-cols-[minmax(170px,1fr)_minmax(0,3fr)]
          max-[750.001px]:gap-6 max-[1050.001px]:gap-[5%] gap-[7%] max-[750.001px]:py-10.5 max-[750.001px]:px-0 py-16
          px-0 scroll-mt-6 grid max-md:[.bio-container_>_.qq-group--content_+_&]:[border-block-start:0]
          max-md:[.bio-container_>_.qq-group--content_+_&]:[padding-block-start:30px]
        `} aria-labelledby="intro-title"><div className={`
          bio-section-label [&>span]:text-[var(--lime)] [&>span]:text-[13px] max-[750.001px]:[&_h2]:mt-2
          max-[750.001px]:[&_h2]:mr-0 max-[750.001px]:[&_h2]:mb-0 max-[750.001px]:[&_h2]:ml-0 [&_h2]:my-3 [&_h2]:mx-0
          [&_h2]:text-[23px] [&_h2]:font-medium [&_p]:text-[var(--soft)] [&_p]:text-[14px] [&_p]:leading-[1.9]
          max-[750.001px]:[&_p]:hidden [.bio-accountability_&_>_span]:text-[#edaa91]
        `}><span>01 / 人物</span><h2 id="intro-title">他是谁</h2></div><div className={`
          bio-prose max-w-212.5 [&_p]:text-[var(--soft)] [&_p]:mt-0 [&_p]:mr-0 [&_p]:mb-6 [&_p]:ml-0 [&_p]:text-[16px]
          [&_p]:leading-[2.1] [&_p:last-child]:mb-0 [&_h3]:mt-0 [&_h3]:mr-0 [&_h3]:mb-6 [&_h3]:ml-0
          [&_h3]:text-[clamp(26px,3vw,40px)] [&_h3]:font-medium [&_h3]:leading-[1.65] [&_h3_span]:text-[var(--lime)]
          [.bio-accountability_&_h3_span]:text-[#edaa91] [.bio-accountability_&_p]:mb-[clamp(24px,3vw,32px)]
          [.bio-comments_&_p]:mb-[clamp(24px,3vw,32px)] [.bio-comments_&_h3]:mb-3.5
        `}><p className={`
          bio-lead [.bio-prose_&]:text-[#e5eadd] max-[540.001px]:[.bio-prose_&]:text-[18px] [.bio-prose_&]:text-[20px]
          [.bio-prose_&]:leading-[1.9]
        `}>徽剑，本名吴恺，安徽安庆人。早年在深圳从事互联网行业。他本可以安稳经营事业、平淡度日，却选择走上一条艰难而危险的民间反诈之路。</p><p>没有官方侦查权限，没有专业团队支撑。他凭一台电脑，日夜搜集线索、整理证据，通过个人平台持续曝光电诈内幕。他知道揭开黑产会招致报复，却仍拒绝向黑恶势力妥协。</p></div></section>
        <div className={`
          bio-life-lead [background:var(--lime)] text-[#26352b] rounded-[20px] justify-between items-center
          gap-[clamp(24px,5vw,64px)] mt-[5px] mr-0 mb-[clamp(42px,6vw,64px)] ml-0 py-[clamp(24px,4vw,48px)]
          px-[clamp(22px,5vw,64px)] flex [&_p]:text-pretty [&_p]:max-w-[24em] [&_p]:m-0 [&_p]:text-[clamp(22px,3vw,36px)]
          [&_p]:font-semibold [&_p]:leading-[1.5] [&_p_>_span]:text-[#435337] [&_p_>_span]:tracking-[.06em]
          [&_p_>_span]:mb-[clamp(8px,1vw,12px)] [&_p_>_span]:text-[clamp(15px,1.6vw,19px)] [&_p_>_span]:font-medium
          [&_p_>_span]:leading-[1.45] [&_p_>_span]:block
        `}>
          <p>
            <span>从搜集线索到实名举报，</span>
            徽剑一步步把电诈园区的内幕带到公众面前。
          </p>
          <span className={`
            bio-life-lead-star [aspect-ratio:1] [border:1px_solid] rounded-full flex-none [place-items:center]
            w-[clamp(56px,7vw,88px)] text-[clamp(26px,3.5vw,42px)] leading-[1] max-[750.001px]:hidden grid
          `} aria-hidden="true">✳</span>
        </div>
        <section className={`
          bio-chapter [border-top:1px_solid_#ffffff20] max-[750.001px]:grid-cols-[1fr]
          max-[1050.001px]:grid-cols-[170px_minmax(0,1fr)] grid-cols-[minmax(170px,1fr)_minmax(0,3fr)]
          max-[750.001px]:gap-6 max-[1050.001px]:gap-[5%] gap-[7%] max-[750.001px]:py-10.5 max-[750.001px]:px-0 py-16
          px-0 scroll-mt-6 grid
        `} id="life" aria-labelledby="life-title"><div className={`
          bio-section-label [&>span]:text-[var(--lime)] [&>span]:text-[13px] max-[750.001px]:[&_h2]:mt-2
          max-[750.001px]:[&_h2]:mr-0 max-[750.001px]:[&_h2]:mb-0 max-[750.001px]:[&_h2]:ml-0 [&_h2]:my-3 [&_h2]:mx-0
          [&_h2]:text-[23px] [&_h2]:font-medium [&_p]:text-[var(--soft)] [&_p]:text-[14px] [&_p]:leading-[1.9]
          max-[750.001px]:[&_p]:hidden [.bio-accountability_&_>_span]:text-[#edaa91]
        `}><span>02 / 生平</span><h2 id="life-title">他走过的路</h2><p>从揭露罪恶，<br />到最后的坚守。</p></div><div className="bio-timeline">{timeline.map((item, index) => <article className={`
          bio-event [border-left:1px_solid_#d5ee9140] max-[540.001px]:pt-0 max-[540.001px]:pr-0 max-[540.001px]:pb-8
          max-[540.001px]:pl-6 pt-0 pr-0 pb-10 pl-8 relative [&::before]:[content:""]
          [&::before]:[background:var(--lime)] [&::before]:rounded-full [&::before]:w-[9px] [&::before]:h-[9px]
          [&::before]:absolute [&::before]:top-2 [&::before]:left-[-5px] [&::before]:[box-shadow:0_0_0_5px_#171c20]
          [&:last-of-type]:pb-[15px] [&_time]:text-[var(--lime)] [&_time]:[font:16px/1.6_Arial,sans-serif] [&_h3]:my-3
          [&_h3]:mx-0 max-[540.001px]:[&_h3]:text-[21px] [&_h3]:text-[23px] [&_h3]:font-medium [&_p]:text-[var(--soft)]
          [&_p]:max-w-[44em] [&_p]:m-0 [&_p]:text-[16px] [&_p]:leading-[2]
        `} key={item.year}><div className={`bio-event-meta justify-between items-center gap-5 flex [&>span]:text-[#919b94] [&>span]:[font:13px/1.6_Arial,sans-serif]`}><time>{item.year}</time><span>0{index + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
        <section className={`
          bio-chapter bio-legacy [border-top:1px_solid_#ffffff20] max-[750.001px]:grid-cols-[1fr]
          max-[1050.001px]:grid-cols-[170px_minmax(0,1fr)] grid-cols-[minmax(170px,1fr)_minmax(0,3fr)]
          max-[750.001px]:gap-6 max-[1050.001px]:gap-[5%] gap-[7%] max-[750.001px]:py-10.5 max-[750.001px]:px-0 py-16
          px-0 scroll-mt-6 grid
        `} aria-labelledby="legacy-title"><div className={`
          bio-section-label [&>span]:text-[var(--lime)] [&>span]:text-[13px] max-[750.001px]:[&_h2]:mt-2
          max-[750.001px]:[&_h2]:mr-0 max-[750.001px]:[&_h2]:mb-0 max-[750.001px]:[&_h2]:ml-0 [&_h2]:my-3 [&_h2]:mx-0
          [&_h2]:text-[23px] [&_h2]:font-medium [&_p]:text-[var(--soft)] [&_p]:text-[14px] [&_p]:leading-[1.9]
          max-[750.001px]:[&_p]:hidden [.bio-accountability_&_>_span]:text-[#edaa91]
        `}><span>03 / 铭记</span><h2 id="legacy-title">勇气的回响</h2></div><div className={`
          bio-prose max-w-212.5 [&_p]:text-[var(--soft)] [&_p]:mt-0 [&_p]:mr-0 [&_p]:mb-6 [&_p]:ml-0 [&_p]:text-[16px]
          [&_p]:leading-[2.1] [&_p:last-child]:mb-0 [&_h3]:mt-0 [&_h3]:mr-0 [&_h3]:mb-6 [&_h3]:ml-0
          [&_h3]:text-[clamp(26px,3vw,40px)] [&_h3]:font-medium [&_h3]:leading-[1.65] [&_h3_span]:text-[var(--lime)]
          [.bio-accountability_&_h3_span]:text-[#edaa91] [.bio-accountability_&_p]:mb-[clamp(24px,3vw,32px)]
          [.bio-comments_&_p]:mb-[clamp(24px,3vw,32px)] [.bio-comments_&_h3]:mb-3.5
        `}><h3>揭露罪恶的人，<br />不该付出<span>生命的代价。</span></h3><p>徽剑的故事提醒我们：诈骗从来不只是屏幕另一端的数字，而是一条侵害信任、自由与生命的黑色链条。记住他，是不忘受害者的苦难，也不忘为守护他人而牺牲的人。</p></div></section>
        <section className={`
          bio-chapter bio-accountability [border-top:1px_solid_#ffffff20] max-[750.001px]:grid-cols-[1fr]
          max-[1050.001px]:grid-cols-[170px_minmax(0,1fr)] grid-cols-[minmax(170px,1fr)_minmax(0,3fr)]
          max-[750.001px]:gap-6 max-[1050.001px]:gap-[5%] gap-[7%] max-[750.001px]:py-10.5 max-[750.001px]:px-0 py-16
          px-0 scroll-mt-6 grid
        `} id="accountability" aria-labelledby="accountability-title">
          <div className={`
            bio-section-label [&>span]:text-[var(--lime)] [&>span]:text-[13px] max-[750.001px]:[&_h2]:mt-2
            max-[750.001px]:[&_h2]:mr-0 max-[750.001px]:[&_h2]:mb-0 max-[750.001px]:[&_h2]:ml-0 [&_h2]:my-3 [&_h2]:mx-0
            [&_h2]:text-[23px] [&_h2]:font-medium [&_p]:text-[var(--soft)] [&_p]:text-[14px] [&_p]:leading-[1.9]
            max-[750.001px]:[&_p]:hidden [.bio-accountability_&_>_span]:text-[#edaa91]
          `}>
            <span>04 / 追责</span>
            <h2 id="accountability-title">人民的追责</h2>
          </div>
          <div className={`
            bio-prose max-w-212.5 [&_p]:text-[var(--soft)] [&_p]:mt-0 [&_p]:mr-0 [&_p]:mb-6 [&_p]:ml-0 [&_p]:text-[16px]
            [&_p]:leading-[2.1] [&_p:last-child]:mb-0 [&_h3]:mt-0 [&_h3]:mr-0 [&_h3]:mb-6 [&_h3]:ml-0
            [&_h3]:text-[clamp(26px,3vw,40px)] [&_h3]:font-medium [&_h3]:leading-[1.65] [&_h3_span]:text-[var(--lime)]
            [.bio-accountability_&_h3_span]:text-[#edaa91] [.bio-accountability_&_p]:mb-[clamp(24px,3vw,32px)]
            [.bio-comments_&_p]:mb-[clamp(24px,3vw,32px)] [.bio-comments_&_h3]:mb-3.5
          `}>
            <h3>记住英雄，<br />也要让罪恶<span>付出代价。</span></h3>
            <p>揭露迫害与暴行，追问犯罪者的责任。<br />让伤害无辜者的人，受到法律的惩处。</p>
            <Link className={`
              bio-accountability-link text-[#2c211e] whitespace-nowrap bg-[#edaa91] rounded-[30px] justify-between
              items-center gap-8 w-50 h-[67px] py-[13px] px-6 text-[16px] font-semibold inline-flex [&_span]:text-[24px]
              hover:bg-[#f5c1ad] focus-visible:[outline-offset:4px] focus-visible:[outline:2px_solid_#edaa91]
            `} href="/criminals">查看罪犯页面 <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
        <section className={`
          bio-chapter bio-comments [border-top:1px_solid_#ffffff20] max-[750.001px]:grid-cols-[1fr]
          max-[1050.001px]:grid-cols-[170px_minmax(0,1fr)] grid-cols-[minmax(170px,1fr)_minmax(0,3fr)]
          max-[750.001px]:gap-6 max-[1050.001px]:gap-[5%] gap-[7%] max-[750.001px]:py-10.5 max-[750.001px]:px-0 py-16
          px-0 scroll-mt-6 grid
        `} id="comments" aria-labelledby="bio-comments-title">
          <div className={`
            bio-section-label [&>span]:text-[var(--lime)] [&>span]:text-[13px] max-[750.001px]:[&_h2]:mt-2
            max-[750.001px]:[&_h2]:mr-0 max-[750.001px]:[&_h2]:mb-0 max-[750.001px]:[&_h2]:ml-0 [&_h2]:my-3 [&_h2]:mx-0
            [&_h2]:text-[23px] [&_h2]:font-medium [&_p]:text-[var(--soft)] [&_p]:text-[14px] [&_p]:leading-[1.9]
            max-[750.001px]:[&_p]:hidden [.bio-accountability_&_>_span]:text-[#edaa91]
          `}>
            <span>05 / 评论</span>
            <h2 id="bio-comments-title">徽剑评论</h2>
          </div>
          <div className={`
            bio-prose max-w-212.5 [&_p]:text-[var(--soft)] [&_p]:mt-0 [&_p]:mr-0 [&_p]:mb-6 [&_p]:ml-0 [&_p]:text-[16px]
            [&_p]:leading-[2.1] [&_p:last-child]:mb-0 [&_h3]:mt-0 [&_h3]:mr-0 [&_h3]:mb-6 [&_h3]:ml-0
            [&_h3]:text-[clamp(26px,3vw,40px)] [&_h3]:font-medium [&_h3]:leading-[1.65] [&_h3_span]:text-[var(--lime)]
            [.bio-accountability_&_h3_span]:text-[#edaa91] [.bio-accountability_&_p]:mb-[clamp(24px,3vw,32px)]
            [.bio-comments_&_p]:mb-[clamp(24px,3vw,32px)] [.bio-comments_&_h3]:mb-3.5
          `}>
            <h3>留下你的<span>声音。</span></h3>
            <p>谈谈你对徽剑的看法与感想。</p>
            <Link className={`
              bio-comments-link text-[#26352b] whitespace-nowrap [background:var(--lime)] rounded-[30px] justify-between
              items-center gap-8 w-50 h-[67px] py-[13px] px-6 text-[16px] font-semibold
              [transition:background-color_.2s,box-shadow_.2s] inline-flex [box-shadow:inset_0_0_0_1px_#26352b14]
              [&:is(:hover,:focus-visible)]:bg-[#e4f6b7] hover:[box-shadow:0_4px_16px_#d5ee911c,inset_0_0_0_1px_#26352b14]
              focus-visible:[outline:2px_solid_var(--lime)] focus-visible:[outline-offset:4px]
            `} href="/heroes/huijian/comments">
              进入评论区
              <span className={`
                bio-comments-icon [border:1.5px_solid] rounded-[7px] flex-none w-6 h-[19px] mb-[3px] relative
                [&::before]:[content:""] [&::before]:[background:currentColor] [&::before]:rounded-full [&::before]:w-[3px]
                [&::before]:h-[3px] [&::before]:absolute [&::before]:top-[50%] [&::before]:left-[50%]
                [&::before]:[transform:translate(-50%,-50%)] [&::before]:[box-shadow:-5px_0,5px_0]
                [&::after]:[background:var(--lime)] [&::after]:[content:""] [&::after]:[border-bottom:1.5px_solid]
                [&::after]:[border-left:1.5px_solid] [&::after]:w-1.5 [&::after]:h-1.5 [&::after]:absolute
                [&::after]:bottom-[-4px] [&::after]:left-[5px] [&::after]:[transform:skewY(-35deg)]
                [.bio-comments-link:is(:hover,:focus-visible)_&::after]:bg-[#e4f6b7]
              `} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
      <SiteFooter action={{ href: "/", label: "返回首页" }} />
    </main>
  );
}
