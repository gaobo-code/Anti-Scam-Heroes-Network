import Image from "next/image";

const groupName = "反诈英雄网";
const groupNumber = "1124140415";

export default function QqGroup({ placement }: { placement: "header" | "content" }) {
  const icon = <Image src="/tencent-qq.png" alt="QQ 群" width={30} height={30} loading="eager" unoptimized />;

  if (placement === "header") {
    return (
      <div className={`
        qq-group qq-group--header [--qq-accent:var(--lime,#d5ee91)] text-[#fff1f3] whitespace-nowrap bg-[#412c35]
        [border:1px_solid_#dfabb92e] rounded-[9px] justify-start items-center gap-[9px] min-h-11 pt-1 pr-[13px] pb-1
        pl-2 leading-[1.25] max-md:hidden flex [&_img]:[filter:drop-shadow(0_0_1px_#ffffff80)] [&_img]:flex-none
      `}>
        {icon}
        <div className={`qq-group-details gap-[3px] grid`}>
          <span className={`
            qq-group-name font-semibold [.qq-group--header_&]:text-[13px] [.qq-group--header_&]:font-bold
            [.qq-group--header_&]:leading-[1.2]
          `}>{groupName}</span>
          <span className={`
            qq-group-number max-md:[.bio-container_>_.qq-group--content_&]:tracking-[.06em]
            max-md:[.bio-container_>_.qq-group--content_&]:text-[15px]
            max-[767.001px]:[.landing-home_>_.qq-group--content_&]:text-[inherit]
            max-[767.001px]:[.landing-home_>_.qq-group--content_&]:tracking-[.04em]
            max-[767.001px]:[.landing-home_>_.qq-group--content_&]:[background:linear-gradient(#d5ee9159,#d5ee9159)_0/1px_70%_no-repeat]
            max-[767.001px]:[.landing-home_>_.qq-group--content_&]:[padding-inline-start:var(--qq-strip-gap)]
            text-[var(--qq-accent)] tabular-nums select-all [font:600_14px/1.25_Consolas,monospace]
            [.qq-group--header_&]:text-[#e6c0cc] [.qq-group--header_&]:tracking-[.08em] [.qq-group--header_&]:text-[12px]
            [.qq-group--header_&]:leading-[1] max-md:[.qq-group--content_&]:tracking-[.04em]
            max-md:[.qq-group--content_&]:whitespace-nowrap max-md:[.qq-group--content_&]:[-webkit-user-select:text]
            max-md:[.qq-group--content_&]:select-text max-md:[.qq-group--content_&]:text-[clamp(18px,5vw,22px)]
          `}>{groupNumber}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`
      qq-group qq-group--content max-md:[.bio-container_>_&]:[border:0]
      max-md:[.bio-container_>_&]:[background:linear-gradient(90deg,#d5ee910b,#0000)]
      max-md:[.bio-container_>_&]:[border-block:1px_solid_#c1d5a32b] max-md:[.bio-container_>_&]:rounded-none
      max-md:[.bio-container_>_&]:gap-y-1.5 max-md:[.bio-container_>_&]:gap-x-3 max-md:[.bio-container_>_&]:m-0
      max-md:[.bio-container_>_&]:py-2 max-md:[.bio-container_>_&]:px-2.5 max-md:[.bio-container_>_&]:text-[14px]
      max-[767.001px]:[.landing-home_>_&]:[--qq-strip-gap:clamp(10px,_3.6vw,_16px)]
      max-[767.001px]:[.landing-home_>_&]:justify-center max-[767.001px]:[.landing-home_>_&]:gap-y-1.5
      max-[767.001px]:[.landing-home_>_&]:gap-x-[var(--qq-strip-gap)] max-[767.001px]:[.landing-home_>_&]:py-2
      max-[767.001px]:[.landing-home_>_&]:px-[var(--landing-gutter)] max-[767.001px]:[.landing-home_>_&]:[border:0]
      max-[767.001px]:[.landing-home_>_&]:text-[var(--landing-ribbon-font-size)]
      max-[767.001px]:[.landing-home_>_&]:[background:linear-gradient(#29362d,#222d27)]
      max-[767.001px]:[.landing-home_>_&]:[border-block-end:1px_solid_#d5ee9129]
      max-[767.001px]:[.landing-home_>_&]:rounded-none max-[767.001px]:[.landing-home_>_&]:m-0
      [--qq-accent:var(--lime,#d5ee91)] text-[#edf2e7] [border:1px_solid_#d5ee9140]
      max-md:[border-inline-start:3px_solid_var(--qq-accent)]
      max-md:[background:radial-gradient(at_100%_0,#d5ee911a,#0000_75%),#232d26]
      max-md:[border-radius:4px_13px_13px_4px] max-md:flex-wrap justify-between items-center max-md:gap-y-2
      max-md:gap-x-3.5 max-md:my-6 max-md:py-3 max-md:px-[clamp(12px,4vw,22px)] max-md:text-[15px] leading-[1.25]
      max-md:flex hidden [&_img]:[filter:drop-shadow(0_0_1px_#ffffff80)] [&_img]:flex-none
    `}>
      <div className={`qq-group-identity items-center gap-2 flex`}>
        <span className={`
          qq-group-icon max-md:[.bio-container_>_.qq-group--content_&]:[background:0_0]
          max-md:[.bio-container_>_.qq-group--content_&]:[border:0] max-md:[.bio-container_>_.qq-group--content_&]:w-7
          max-md:[.bio-container_>_.qq-group--content_&]:h-7 max-md:[.bio-container_>_.qq-group--content_&_img]:w-6
          max-md:[.bio-container_>_.qq-group--content_&_img]:h-6
          max-[767.001px]:[.landing-home_>_.qq-group--content_&]:[background:0_0]
          max-[767.001px]:[.landing-home_>_.qq-group--content_&]:[border:0]
          max-[767.001px]:[.landing-home_>_.qq-group--content_&]:w-6
          max-[767.001px]:[.landing-home_>_.qq-group--content_&]:h-7
          max-[767.001px]:[.landing-home_>_.qq-group--content_&_img]:w-6
          max-[767.001px]:[.landing-home_>_.qq-group--content_&_img]:h-6
          [background:radial-gradient(circle_at_30%_20%,#374638,#252f28_74%)] [border:1px_solid_#d5ee9138] rounded-full
          flex-none [place-items:center] w-9 h-9 grid
        `}>{icon}</span>
        <span className={`
          qq-group-name font-semibold [.qq-group--header_&]:text-[13px] [.qq-group--header_&]:font-bold
          [.qq-group--header_&]:leading-[1.2]
        `}>{groupName}</span>
      </div>
      <span className={`
        qq-group-number max-md:[.bio-container_>_.qq-group--content_&]:tracking-[.06em]
        max-md:[.bio-container_>_.qq-group--content_&]:text-[15px]
        max-[767.001px]:[.landing-home_>_.qq-group--content_&]:text-[inherit]
        max-[767.001px]:[.landing-home_>_.qq-group--content_&]:tracking-[.04em]
        max-[767.001px]:[.landing-home_>_.qq-group--content_&]:[background:linear-gradient(#d5ee9159,#d5ee9159)_0/1px_70%_no-repeat]
        max-[767.001px]:[.landing-home_>_.qq-group--content_&]:[padding-inline-start:var(--qq-strip-gap)]
        text-[var(--qq-accent)] tabular-nums select-all [font:600_14px/1.25_Consolas,monospace]
        [.qq-group--header_&]:text-[#e6c0cc] [.qq-group--header_&]:tracking-[.08em] [.qq-group--header_&]:text-[12px]
        [.qq-group--header_&]:leading-[1] max-md:[.qq-group--content_&]:tracking-[.04em]
        max-md:[.qq-group--content_&]:whitespace-nowrap max-md:[.qq-group--content_&]:[-webkit-user-select:text]
        max-md:[.qq-group--content_&]:select-text max-md:[.qq-group--content_&]:text-[clamp(18px,5vw,22px)]
      `}>{groupNumber}</span>
    </div>
  );
}
