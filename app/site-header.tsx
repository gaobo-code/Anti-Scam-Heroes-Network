import Image from "next/image";
import Link from "next/link";
import FriendlyLinks from "./friendly-links";
import QqGroup from "./qq-group";

type SiteHeaderProps = {
  action: { href: string; label: string };
  showFriendlyLinks?: boolean;
  showQqGroup?: boolean;
  overlay?: boolean;
};

export default function SiteHeader({
  action,
  showFriendlyLinks = false,
  showQqGroup = false,
  overlay = false,
}: SiteHeaderProps) {
  return (
    <header className={`site-header [--header-accent:#d5ee91] [--header-action-border:#d5ee9152] [--header-action-bg:#d5ee9112] [--header-action-hover-bg:#d5ee9124] text-[#f1f2e9] bg-[#171c20] [border-bottom:1px_solid_#ffffff26] [&_:is(.site-header-brand,_.site-header-nav_>_a,_.site-header-nav_>_button):focus-visible]:[outline:2px_solid_var(--header-accent)] [&_:is(.site-header-brand,_.site-header-nav_>_a,_.site-header-nav_>_button):focus-visible]:[outline-offset:3px] ${showFriendlyLinks ? " site-header-pair" : ""}${overlay ? " site-header-overlay" : ""}`}>
      <nav className={`
        site-header-inner w-full max-w-360 max-[600.001px]:min-h-16 min-h-19.5 pt-2
        pr-[max(clamp(14px,_5vw,_72px),_env(safe-area-inset-right))] pb-2
        pl-[max(clamp(14px,_5vw,_72px),_env(safe-area-inset-left))] flex-wrap justify-between items-center
        max-[600.001px]:gap-2 gap-y-2 gap-x-4 mx-auto flex
        max-[600.001px]:[.site-header-pair_&]:[padding-block:8px_9px]
        max-[540.001px]:[.site-header-pair_&]:[padding-inline:max(6%,_env(safe-area-inset-left))_max(6%,_env(safe-area-inset-right))]
        max-[600.001px]:[.site-header-pair_&]:grid-cols-[minmax(0,1fr)]
        max-[600.001px]:[.site-header-pair_&]:justify-items-start max-[600.001px]:[.site-header-pair_&]:gap-y-[1px]
        max-[600.001px]:[.site-header-pair_&]:grid
      `} aria-label="主导航">
        <Link className={`
          site-header-brand whitespace-nowrap items-center max-[600.001px]:gap-[7px] gap-2.5 min-h-11
          max-[600.001px]:text-[1rem] text-[1.125rem] font-bold leading-[1.25] inline-flex
          max-[600.001px]:[.site-header-pair_&]:tracking-[0] [.site-header-pair_&]:tracking-[.035em]
          max-[600.001px]:[.site-header-pair_&]:gap-2.5 max-[600.001px]:[.site-header-pair_&]:text-[1.125rem]
          [@media(hover:hover)]:hover:text-[var(--header-accent)]
        `} href="/" aria-label="反诈英雄网首页">
          <span className={`
            site-header-mark bg-[#d5ee9112] [border:1px_solid_#d5ee913d] max-[600.001px]:rounded-[9px] rounded-[12px]
            flex-none [place-items:center] max-[600.001px]:w-8 w-10 max-[600.001px]:h-8 h-10 grid
            max-[600.001px]:[.site-header-pair_&]:bg-[#c3d4ae0f] [.site-header-pair_&]:[background:0_0]
            max-[600.001px]:[.site-header-pair_&]:[border:1px_solid_#c3d4ae26] [.site-header-pair_&]:[border:0]
            max-[600.001px]:[.site-header-pair_&]:rounded-full max-[600.001px]:[.site-header-pair_&]:w-8.5
            max-[600.001px]:[.site-header-pair_&]:h-8.5 max-[600.001px]:[&_img]:w-6 max-[600.001px]:[&_img]:h-6
          `}>
            <Image src="/brand-light.webp" alt="" width={28} height={28} />
          </span>
          <span>反诈英雄网</span>
        </Link>
        <div className={`
          site-header-nav [&_>_:is(a,_button)]:whitespace-nowrap [&_>_:is(a,_button)]:items-center
          [&_>_:is(a,_button)]:min-h-11 [&_>_:is(a,_button)]:font-semibold [&_>_:is(a,_button)]:inline-flex items-center
          max-[600.001px]:gap-1 gap-3 max-[600.001px]:text-[.875rem] text-[.9375rem] leading-[1.25] flex
          max-[600.001px]:[.site-header-pair_&]:justify-between max-[600.001px]:[.site-header-pair_&]:gap-3
          [.site-header-pair_&]:gap-1.5 max-[600.001px]:[.site-header-pair_&]:w-full
          md:[.site-header-pair_&:has(>_.qq-group--header)]:gap-3.5
          [.site-header-pair_&_>_:is(a,_button)]:[background:0_0] [.site-header-pair_&_>_:is(a,_button)]:[border:0]
          [.site-header-pair_&_>_:is(a,_button)]:rounded-[8px] [.site-header-pair_&_>_:is(a,_button)]:justify-center
          [.site-header-pair_&_>_:is(a,_button)]:gap-2 [.site-header-pair_&_>_:is(a,_button)]:px-3.5
          max-[600.001px]:[.site-header-pair_&_>_button]:text-[#94ae90] [.site-header-pair_&_>_button]:text-[#e2ebdf]
          [.site-header-pair_&_>_button]:cursor-pointer
          max-[600.001px]:[.site-header-pair_&_>_button]:[padding-inline:0_8px]
          min-[600.001px]:[.site-header-pair_&_>_button]:[background:#242d25_linear-gradient(#f0ffc30d,#0000)]
          min-[600.001px]:[.site-header-pair_&_>_button]:[min-inline-size:7rem]
          [@media(hover:hover)]:[.site-header-pair_&_>_button:hover]:text-[#f6f8ee]
          [@media(hover:hover)]:min-[600.001px]:[.site-header-pair_&_>_button:hover]:bg-[#35442d]
          max-[600.001px]:[.site-header-pair_&_>_:is(a,_button)::before]:[content:none]
        `}>
          {showQqGroup && <QqGroup placement="header" />}
          {showFriendlyLinks && <FriendlyLinks />}
          <Link className={`
            site-header-action [.criminals-page_&]:[--header-accent:var(--case-accent)]
            [.criminals-page_&]:[--header-action-border:color-mix(in_srgb,_var(--case-accent)_32%,_transparent)]
            [.criminals-page_&]:[--header-action-bg:color-mix(in_srgb,_var(--case-accent)_7%,_transparent)]
            [.criminals-page_&]:[--header-action-hover-bg:color-mix(in_srgb,_var(--case-accent)_14%,_transparent)]
            [.huijian-discussion-page_&]:[--header-accent:var(--case-accent)]
            [.huijian-discussion-page_&]:[--header-action-border:color-mix(in_srgb,_var(--case-accent)_32%,_transparent)]
            [.huijian-discussion-page_&]:[--header-action-bg:color-mix(in_srgb,_var(--case-accent)_7%,_transparent)]
            [.huijian-discussion-page_&]:[--header-action-hover-bg:color-mix(in_srgb,_var(--case-accent)_14%,_transparent)]
            [.site-header-nav_>_&]:[border:1px_solid_var(--header-action-border)]
            [.site-header-nav_>_&]:[background:var(--header-action-bg)] [.site-header-nav_>_&]:text-[var(--header-accent)]
            [.site-header-nav_>_&]:rounded-full max-[600.001px]:[.site-header-nav_>_&]:px-2.5 [.site-header-nav_>_&]:px-4
            [.site-header-pair_.site-header-nav_>_&]:[background:var(--header-action-bg)]
            max-[600.001px]:[.site-header-pair_.site-header-nav_>_&]:[border:1px_solid_var(--header-action-border)]
            max-[600.001px]:[.site-header-pair_.site-header-nav_>_&]:rounded-[9px]
            max-[600.001px]:[.site-header-pair_.site-header-nav_>_&]:px-3.5 [.site-header-pair_&::before]:box-border
            [.site-header-pair_&::before]:[content:""]
            [.site-header-pair_&::before]:[background:linear-gradient(currentColor,currentColor)_50%/1px_100%_no-repeat]
            [.site-header-pair_&::before]:[border:1.5px_solid] [.site-header-pair_&::before]:rounded-[2px]
            [.site-header-pair_&::before]:flex-none [.site-header-pair_&::before]:w-4 [.site-header-pair_&::before]:h-4
            [.site-header-pair_&[href="/"]::before]:[clip-path:polygon(evenodd,8px_0,16px_7px,14px_7px,14px_15px,2px_15px,2px_7px,0_7px,8px_0,8px_2px,3.5px_6px,3.5px_13.5px,6px_13.5px,6px_9px,10px_9px,10px_13.5px,12.5px_13.5px,12.5px_6px,8px_2px)]
            [.site-header-pair_&[href="/"]::before]:[background:currentColor]
            [.site-header-pair_&[href="/"]::before]:[border:0] [.site-header-pair_&[href="/"]::before]:rounded-none
            [@media(hover:hover)]:[.site-header-nav_>_&:hover]:[border-color:var(--header-accent)]
            [@media(hover:hover)]:[.site-header-nav_>_&:hover]:[background:var(--header-action-hover-bg)]
            [@media(hover:hover)]:[.site-header-pair_.site-header-nav_>_&:hover]:[background:var(--header-action-hover-bg)]
          `} href={action.href}>{action.label}</Link>
        </div>
      </nav>
    </header>
  );
}
