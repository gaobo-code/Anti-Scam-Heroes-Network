import Image from "next/image";
import Link from "next/link";
import QqGroup from "./qq-group";
import { pageMetadata } from "./seo";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import "./home.css";

export const metadata = pageMetadata("/");

const tributeImageSizes = "(max-width: 767px) min(89vw, 542px), (max-width: 1100px) 45vw, 460px";

export default function Home() {
  return (
    <main className={`
      landing landing-home [--night:#171c20] [--lime:#d5ee91] [--soft:#b3bbb6] text-[#f1f2e9]
      max-[767.001px]:[background:radial-gradient(ellipse_360px_300px_at_75%_230px,_#29372d,_transparent),_var(--night)]
      [background:radial-gradient(ellipse_520px_380px_at_76%_260px,_#26332a,_transparent),_var(--night)]
      max-[767.001px]:[--landing-gutter:max(clamp(18px,_5.5vw,_32px),_env(safe-area-inset-left),_env(safe-area-inset-right))]
      max-[767.001px]:[--landing-content-width:min(560px,_calc(100%_-_2_*_var(--landing-gutter)))]
      max-[767.001px]:[--landing-ribbon-font-size:clamp(13px,_4.15vw,_20px)]
      [font-family:Microsoft_YaHei,PingFang_SC,sans-serif] text-[16px] leading-[1.7] overflow-x-clip
      [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--lime)]
      [&_:is(a,_button):focus-visible]:[outline-offset:6px] motion-reduce:[&_*]:scroll-auto
      motion-reduce:[&_*]:[transition:none]!
    `} id="top">
      <SiteHeader action={{ href: "/heroes/huijian", label: "阅读故事" }} showFriendlyLinks showQqGroup />
      <section className={`
        landing-hero max-[767.001px]:px-0 px-[5%] max-w-360 max-[767.001px]:w-[var(--landing-content-width)]
        max-[767.001px]:pt-0 pt-2.5 mx-auto
      `} aria-labelledby="landing-title">
        <div className={`
          landing-label text-[var(--soft)] max-[767.001px]:tracking-[.03em] max-[850.001px]:flex-col justify-between
          max-[850.001px]:gap-1.5 gap-5 pt-5.5 text-[13px] flex [&>span:first-child]:text-[var(--lime)]
          [&>span:first-child]:items-center [&>span:first-child]:gap-2.5 [&>span:first-child]:flex
          [&_i]:[background:var(--lime)] [&_i]:rounded-full [&_i]:shrink-0 [&_i]:w-[7px] [&_i]:h-[7px]
        `}><span><i /> 纪念与电诈恶势力抗争的英雄</span><span className={`landing-motto max-[767.001px]:hidden`}>铭记牺牲 / 守护正义</span></div>
        <div className={`
          landing-composition max-[767.001px]:grid-cols-[minmax(0,1fr)] max-[850.001px]:grid-cols-[1fr]
          max-[1100.001px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]
          items-center max-[767.001px]:gap-7.5 max-[850.001px]:gap-12 max-[1100.001px]:gap-[5%] gap-[7%]
          max-[767.001px]:pt-6.5 max-[767.001px]:pr-0 max-[767.001px]:pb-10 max-[767.001px]:pl-0 max-[850.001px]:pt-13
          max-[850.001px]:pr-0 max-[850.001px]:pb-15.5 max-[850.001px]:pl-0 pt-15.5 pr-0 pb-17.5 pl-0 grid
        `}>
          <div className={`
            landing-copy [&_h1]:tracking-[-.055em] [&_h1]:m-0 max-[767.001px]:[&_h1]:text-[clamp(44px,13vw,70px)]
            max-[850.001px]:[&_h1]:text-[clamp(64px,10vw,90px)] max-[1100.001px]:[&_h1]:text-[clamp(58px,7vw,78px)]
            [&_h1]:text-[clamp(64px,7.1vw,102px)] [&_h1]:font-[850] max-[767.001px]:[&_h1]:leading-[1.08]
            [&_h1]:leading-[1.18]
          `}><p className={`
            landing-eyebrow text-[var(--soft)] max-[767.001px]:max-w-[28em] max-[850.001px]:max-w-[none] max-w-[32em]
            max-[767.001px]:mt-0 max-[767.001px]:mr-0 max-[767.001px]:mb-4 max-[767.001px]:ml-0 mt-0 mr-0 mb-7 ml-0
            max-[767.001px]:text-[14px] text-[15px] max-[767.001px]:leading-[1.6]
          `}>他们为揭露罪恶而战，我们为铭记英雄而来。</p><h1 id="landing-title">不忘记<span className={`landing-title-line whitespace-nowrap max-[767.001px]:mt-1 mt-1.5 block`}>每位<span className={`landing-highlight text-[var(--lime)]`}>英雄<span className={`landing-period ml-[3px]`}>.</span></span></span></h1><p className={`
            landing-description text-[var(--soft)] max-[767.001px]:text-pretty
            max-[767.001px]:[border-inline-start:2px_solid_#d5ee9166] max-[767.001px]:max-w-[30em]
            min-[767.001px]:max-[850.001px]:max-w-[34em] min-[850.001px]:max-[1100.001px]:max-w-[26em] max-[767.001px]:mt-6
            max-[767.001px]:mr-0 max-[767.001px]:mb-0 max-[767.001px]:ml-0 my-8.5 mx-0
            max-[767.001px]:[padding-inline-start:12px] max-[767.001px]:text-[16px] text-[17px]
            max-[767.001px]:leading-[1.75] leading-[2] max-[1100.001px]:[&_br]:hidden
          `}>他们揭露电诈、直面暴力，为受害者发声。<br />有人因此付出生命。我们不能让他们被遗忘。</p><Link className={`
            landing-story-link [border-bottom:1px_solid_#ffffff50] items-center gap-7 min-h-12 pb-2 text-[15px]
            max-[767.001px]:hidden inline-flex [&_span]:text-[var(--lime)] [&_span]:text-[24px]
            [&_span]:[transition:transform_.2s] hover:[border-bottom-color:var(--lime)]
            [&:hover_span]:[transform:translate(3px,-3px)]
          `} href="/heroes/huijian">从徽剑的故事开始 <span aria-hidden="true">↗</span></Link></div>
          <aside className={`
            landing-feature text-[#222b25] [background:linear-gradient(145deg,#f2f4ec,#e7eddf)]
            [border:1px_solid_#ffffff78] max-[767.001px]:rounded-[18px] rounded-[22px] max-[850.001px]:justify-self-center
            max-[850.001px]:w-full min-w-0 max-[850.001px]:max-w-140 max-[767.001px]:p-[clamp(18px,5vw,26px)]
            max-[850.001px]:p-7.5 max-[1100.001px]:p-[25px] p-7.5 relative max-[767.001px]:[transform:none]
            max-[850.001px]:[transform:rotate(1deg)] [transform:rotate(1.5deg)]
            max-[767.001px]:[box-shadow:0_8px_#d5ee9110,0_16px_32px_#0b110e45]
            [box-shadow:10px_16px_#d5ee9110,0_22px_44px_#0b110e45]
          `} aria-labelledby="featured-name">
            <div className={`
              landing-card-top text-[#58634f] max-[767.001px]:tracking-[.06em]
              max-[767.001px]:[border-bottom:1px_solid_#263b3020] justify-between items-center max-[767.001px]:pb-2.5
              max-[767.001px]:text-[12px] text-[13px] flex
            `}><span>铭记英雄 / 001</span><span className={`landing-card-star text-[#536d36] max-[767.001px]:text-[20px] text-[30px] leading-[1]`} aria-hidden="true">✳</span></div>
            <div className={`
              landing-person items-center max-[767.001px]:gap-4 max-md:gap-6 gap-7 max-[767.001px]:mt-4 mt-7 flex
              [&_p]:text-[#596550] [&_p]:mt-0 [&_p]:mr-0 [&_p]:mb-1.5 [&_p]:ml-0 max-[767.001px]:[&_p]:text-[14px]
              [&_p]:text-[13px] [&_h2]:tracking-[.06em] [&_h2]:m-0 max-[767.001px]:[&_h2]:text-[clamp(32px,8.8vw,38px)]
              [&_h2]:text-[38px] [&_h2]:leading-[1.2] md:[&::after]:[content:""] md:[&::after]:pointer-events-none
              md:[&::after]:[background:radial-gradient(circle,#536d366e_1px,#0000_1.5px)_100%/9px_9px]
              md:[&::after]:[flex:0_78px] md:[&::after]:min-w-0 md:[&::after]:h-32.5 md:[&::after]:ml-auto
              md:[&::after]:[mask-image:radial-gradient(farthest-side_at_100%,#000_20%,#0000_100%)]
            `}>
              <div className={`
                landing-avatar max-[767.001px]:[aspect-ratio:4/5] bg-[#c7ccbf] rounded-[12px] shrink-0
                max-[767.001px]:w-[clamp(86px,22vw,108px)] max-md:w-28 w-30 max-[767.001px]:h-auto max-md:h-34 h-36.5 relative
                overflow-hidden [&_img]:object-cover [&_img]:[object-position:center_30%] [&_img]:[filter:saturate(.42)]
              `}>
                <Image src="/wukai.webp" alt="徽剑（吴恺）的照片" fill sizes="(max-width: 767px) clamp(86px, 22vw, 108px), 120px" preload />
              </div>
              <div>
                <p>民间反诈人士</p>
                <h2 id="featured-name">吴恺</h2>
                <span className={`landing-person-pinyin tracking-[.12em] text-[#626e59] mt-[3px] [font:13px/1.5_Arial,sans-serif] block`} lang="zh-Latn">WU KAI</span>
              </div>
            </div>
            <p className={`
              landing-card-text text-[#54614d] max-[767.001px]:text-pretty max-[767.001px]:my-4.5 max-[767.001px]:mx-0 my-7
              mx-0 text-[16px] max-[767.001px]:leading-[1.75] leading-[1.95] max-[850.001px]:[&_br]:hidden
            `}>他揭露缅北、柬埔寨电诈园区的罪恶，<br />因触动犯罪集团利益，遭报复杀害。<br />他叫吴恺，人们记住他的名字：<strong>徽剑</strong>。</p>
            <Link className={`
              landing-read [border-top:1px_solid_#263b3025] justify-between items-center gap-5 max-[767.001px]:pt-4 pt-6
              max-[767.001px]:text-[18px] text-[20px] font-bold max-[767.001px]:leading-[1.45] flex [&_small]:text-[#626e59]
              [&_small]:mt-1 max-[767.001px]:[&_small]:text-[14px] [&_small]:text-[13px] [&_small]:font-normal
              [&_small]:block [.landing-feature_&:focus-visible]:[outline-color:#354c31]
            `} href="/heroes/huijian"><span>走近徽剑<small>阅读他的故事</small></span><span className={`
              landing-arrow text-[var(--lime)] bg-[#26352b] rounded-full shrink-0 [place-items:center] max-[767.001px]:w-11
              w-12.5 max-[767.001px]:h-11 h-12.5 max-[767.001px]:text-[22px] text-[25px] [transition:transform_.2s] grid
              [.landing-read:hover_&]:[transform:rotate(45deg)]
            `} aria-hidden="true">↗</span></Link>
          </aside>
        </div>
      </section>
      <div className={`
        landing-ribbon whitespace-nowrap [background:var(--lime)] text-[#243127]
        max-[767.001px]:text-[var(--landing-ribbon-font-size)] text-[22px] font-bold max-[767.001px]:justify-center
        justify-around items-center max-[767.001px]:gap-2.5 gap-8 max-[767.001px]:py-[13px] max-[767.001px]:px-2.5
        py-4.5 px-6 flex overflow-hidden max-[767.001px]:[&_i]:text-[inherit] [&_i]:text-[30px] [&_i]:not-italic
        [&>span:nth-of-type(2)]:[font:800_22px/1.5_Arial,sans-serif]
        max-[767.001px]:[&>span:nth-of-type(2)]:text-[inherit] max-[767.001px]:[&>:nth-child(n+4)]:hidden
      `} aria-hidden="true"><span>铭记英雄</span><i>✳</i><span>REMEMBER THE BRAVE</span><i>✳</i><span>不忘牺牲，守护正义</span><i>✳</i><span>铭记英雄</span></div>
      <QqGroup placement="content" />
      <section className={`
        landing-purpose max-w-360 max-[767.001px]:w-[var(--landing-content-width)]
        max-[767.001px]:grid-cols-[minmax(0,1fr)] max-[1100.001px]:grid-cols-[1fr]
        grid-cols-[minmax(180px,1fr)_minmax(0,3fr)] max-[767.001px]:gap-y-5 max-[767.001px]:gap-x-[6%]
        max-[1100.001px]:gap-y-7 max-[1100.001px]:gap-x-[6%] gap-[6%] mx-auto max-[767.001px]:py-11
        [padding-block:94px_96px] max-[767.001px]:px-0 px-[5%] scroll-mt-7 grid [&_h2]:tracking-[-.025em] [&_h2]:m-0
        max-[767.001px]:[&_h2]:text-[clamp(25px,7vw,36px)] [&_h2]:text-[clamp(30px,3vw,44px)] [&_h2]:font-medium
        max-[767.001px]:[&_h2]:leading-[1.35] [&_h2]:leading-[1.45] [&_h2_span]:text-[var(--lime)]
      `} id="purpose" aria-labelledby="purpose-title">
        <div>
          <div className={`
            landing-purpose-label text-[var(--lime)] tracking-[.06em] max-[767.001px]:[border-left:2px_solid_#d5ee917d]
            min-[1100.001px]:[border-left:2px_solid_#d5ee917d] max-[767.001px]:flex-wrap max-[1100.001px]:items-center
            max-[767.001px]:gap-3 max-[1100.001px]:gap-5 gap-2 max-[767.001px]:pt-0 max-[767.001px]:pr-0
            max-[767.001px]:pb-0 max-[767.001px]:pl-2.5 max-[1100.001px]:p-0 pt-0.5 pr-0 pb-[3px] pl-4
            [font:13px/1.6_Arial,sans-serif] flex min-[1100.001px]:flex-col min-[1100.001px]:self-start
            min-[1100.001px]:mt-3.5
          `}>
            <span className={`
              landing-purpose-label-en max-[767.001px]:tracking-[.12em] min-[1100.001px]:tracking-[.16em]
              max-[767.001px]:text-[12px] min-[1100.001px]:text-[.75rem] min-[1100.001px]:text-[var(--lime)]
            `} lang="en">OUR PURPOSE</span>
            <span className={`
              landing-purpose-label-zh max-[1100.001px]:text-[var(--soft)] text-[#f1f2e9] tracking-[0]
              max-[767.001px]:[order:-1] min-[1100.001px]:[order:-1] max-[767.001px]:text-[14px]
              min-[767.001px]:max-[1100.001px]:text-[15px]
              min-[1100.001px]:[font:700_1.375rem/1.4_Microsoft_YaHei,PingFang_SC,sans-serif]
            `}>关于这份纪念</span>
          </div>
          <p className={`
            landing-purpose-note max-[1100.001px]:hidden block min-[1100.001px]:max-w-[16em]
            min-[1100.001px]:text-[var(--soft)] min-[1100.001px]:mt-5 min-[1100.001px]:mr-0 min-[1100.001px]:mb-0
            min-[1100.001px]:ml-4.5 min-[1100.001px]:text-[.875rem] min-[1100.001px]:leading-[1.85]
          `}>在祭奠园献一束花，把敬意与思念留给每一位反诈英雄。</p>
        </div>
        <div className="landing-purpose-body">
          <h2 id="purpose-title">揭露罪恶的人，<br />不该付出<span>生命的代价。</span></h2>
          <div className={`
            landing-purpose-details text-[var(--soft)] max-[767.001px]:text-pretty
            max-[767.001px]:grid-cols-[minmax(0,1fr)] grid-cols-[1fr_1fr] max-[767.001px]:gap-5 gap-9
            max-[767.001px]:mt-5.5 mt-9 text-[16px] max-[767.001px]:leading-[1.8] leading-[2] grid [&_p]:m-0
          `}>
            <p>缅北、柬埔寨电诈园区背后的犯罪势力，以诈骗掠夺财产，以拘禁、虐待和暴力迫害无辜的人。面对这些罪恶，有人选择揭露，有人坚持抗争。</p>
            <p>反诈英雄网为纪念这些英雄而建。徽剑因揭露电诈犯罪遭报复杀害，他的经历提醒我们：不能忘记受害者的苦难，也不能忘记为守护他人而牺牲的人。记录他们的故事，是对英雄的致敬，也是对罪恶永不妥协的态度。</p>
          </div>
          <Link
            className={`
              landing-purpose-tribute [background:linear-gradient(135deg,#29362c,#202823_72%)] [border:1px_solid_#c5dcb52c]
              rounded-[18px] max-[767.001px]:mt-8 mt-[clamp(30px,4.4vw,52px)] p-2 block
            `}
            href="/heroes/huijian/memorial"
            aria-labelledby="landing-tribute-title"
          >
            <div className={`
              landing-tribute-gallery max-[767.001px]:grid-cols-[minmax(0,1fr)] grid-cols-[repeat(2,minmax(0,1fr))]
              max-[767.001px]:gap-2 gap-1.5 max-[767.001px]:h-auto h-[clamp(154px,20vw,256px)] grid
            `}>
              <figure className={`
                landing-tribute-image isolate max-[767.001px]:[aspect-ratio:16/9] bg-[#495c4a] rounded-[10px] m-0 relative
                overflow-hidden [&_img]:object-cover [&_figcaption]:text-[#f3f4ec]
                [&_figcaption]:[background:linear-gradient(#0000,#101710db)] max-[767.001px]:[&_figcaption]:pt-4.5
                max-[767.001px]:[&_figcaption]:pr-2.5 max-[767.001px]:[&_figcaption]:pb-2 max-[767.001px]:[&_figcaption]:pl-2.5
                [&_figcaption]:pt-5 [&_figcaption]:pr-3 [&_figcaption]:pb-[9px] [&_figcaption]:pl-3
                max-[767.001px]:[&_figcaption]:text-[13px] [&_figcaption]:text-[.8125rem] [&_figcaption]:leading-[1.4]
                [&_figcaption]:absolute [&_figcaption]:[inset:auto_0_0]
              `}>
                <Image
                  src="/memorial-landscape.webp"
                  loading="eager"
                  alt="松树与银杏掩映着湖面，远处是雾中的山峦"
                  fill
                  sizes={tributeImageSizes}
                />
                <figcaption>徽剑祭奠园风景</figcaption>
              </figure>
              <figure className={`
                landing-tribute-image isolate max-[767.001px]:[aspect-ratio:16/9] bg-[#495c4a] rounded-[10px] m-0 relative
                overflow-hidden [&_img]:object-cover [&_figcaption]:text-[#f3f4ec]
                [&_figcaption]:[background:linear-gradient(#0000,#101710db)] max-[767.001px]:[&_figcaption]:pt-4.5
                max-[767.001px]:[&_figcaption]:pr-2.5 max-[767.001px]:[&_figcaption]:pb-2 max-[767.001px]:[&_figcaption]:pl-2.5
                [&_figcaption]:pt-5 [&_figcaption]:pr-3 [&_figcaption]:pb-[9px] [&_figcaption]:pl-3
                max-[767.001px]:[&_figcaption]:text-[13px] [&_figcaption]:text-[.8125rem] [&_figcaption]:leading-[1.4]
                [&_figcaption]:absolute [&_figcaption]:[inset:auto_0_0]
              `}>
                <Image
                  src="/memorial-flowers.webp"
                  alt="一束白菊放在湖畔园中的石台上"
                  fill
                  sizes={tributeImageSizes}
                />
                <figcaption>献花意象</figcaption>
              </figure>
            </div>
            <div className={`
              landing-tribute-body max-[767.001px]:flex-col justify-between max-[767.001px]:items-stretch items-center
              max-[767.001px]:gap-4.5 gap-y-4.5 gap-x-6 max-[767.001px]:pt-5 max-[767.001px]:pr-2.5 max-[767.001px]:pb-3
              max-[767.001px]:pl-2.5 p-[clamp(14px,2.3vw,26px)] flex max-[767.001px]:[&_h3]:mt-0 max-[767.001px]:[&_h3]:mr-0
              max-[767.001px]:[&_h3]:mb-1.5 max-[767.001px]:[&_h3]:ml-0 [&_h3]:mt-0 [&_h3]:mr-0 [&_h3]:mb-[7px] [&_h3]:ml-0
              max-[767.001px]:[&_h3]:text-[clamp(20px,5.4vw,24px)] [&_h3]:text-[clamp(1.25rem,2.1vw,1.625rem)]
              [&_h3]:font-bold [&_h3]:leading-[1.35] [&_p]:text-[var(--soft)] [&_p]:m-0 max-[767.001px]:[&_p]:text-[16px]
              max-[767.001px]:[&_p]:leading-[1.7] [&_p]:leading-[1.8]
            `}>
              <div>
                <h3 id="landing-tribute-title">徽剑的祭奠园</h3>
                <p>在这里为徽剑献上一束花，写下想对他说的话。</p>
              </div>
              <span className={`
                landing-tribute-action min-h-11 text-[var(--lime)] bg-[#d5ee9114] [border:1px_solid_#d5ee9173] rounded-[8px]
                flex-none justify-center items-center py-2 px-4 font-bold [transition:background-color_.2s,border-color_.2s]
                inline-flex [.landing-purpose-tribute:is(:hover,_:focus-visible)_&]:[border-color:var(--lime)]
                [.landing-purpose-tribute:is(:hover,_:focus-visible)_&]:bg-[#d5ee9128]
              `} aria-hidden="true">进入徽剑的祭奠园</span>
            </div>
          </Link>
        </div>
      </section>
      <SiteFooter action={{ href: "#top", label: "返回顶部" }} />
    </main>
  );
}
