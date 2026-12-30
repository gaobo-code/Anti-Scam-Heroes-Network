import Image from "next/image";

export default function CommentHeading() {
  return (
    <header className={`
      huijian-summary [background:linear-gradient(106deg,#31242e,#24202a_60%,#1e1e27)] [border:1px_solid_#563f4a]
      max-[767.001px]:rounded-[16px] rounded-[20px] grid-cols-[minmax(0,1fr)_auto] items-center
      max-[767.001px]:gap-3.5 gap-[clamp(20px,4vw,56px)] min-w-0 max-[767.001px]:py-3.5
      max-[767.001px]:px-[clamp(16px,4vw,26px)] py-[clamp(18px,1.9vw,24px)] px-[clamp(22px,4.2vw,56px)] grid relative
      overflow-hidden [box-shadow:0_12px_30px_#09090c40] [&::before]:[content:""]
      [&::before]:[background:linear-gradient(#ffc3a0,#b67783)] [&::before]:w-[3px] [&::before]:absolute
      [&::before]:[inset:0_auto_0_0] [&_h1]:text-[var(--case-text)] [&_h1]:tracking-[.025em]
      max-[767.001px]:[&_h1]:text-[clamp(1.55rem,5.2vw,2rem)] [&_h1]:text-[clamp(2rem,3.8vw,3.3rem)]
      [&_h1]:font-[750] [&_h1]:leading-[1.2] [&_h1_span]:text-[var(--case-accent)]
      [.huijian-comments-page_&]:[background:radial-gradient(at_90%_0,#769b4b38,#0000_54%),linear-gradient(112deg,#2d392c,#242e2b_62%,#20272a)]
      [.huijian-comments-page_&]:[border-color:#b1cd7352]
      [.huijian-comments-page_&::before]:[background:linear-gradient(180deg,_var(--case-accent),_#6d8c51)]
    `}>
      <div className={`
        huijian-summary-copy min-w-0 [&_p]:text-[var(--case-muted)] [&_p]:text-pretty max-[767.001px]:[&_p]:mt-2
        [&_p]:mt-3 max-[767.001px]:[&_p]:text-[.875rem] [&_p]:text-[clamp(.9375rem,1.5vw,1.125rem)]
        max-[767.001px]:[&_p]:leading-[1.7] [&_p]:leading-[1.8]
      `}>
        <h1><span>徽剑</span>评论</h1>
        <p>谈谈你对徽剑的看法与感想，留下你的声音。</p>
      </div>
      <div className={`
        huijian-summary-portrait bg-[#171c2060] [border:1px_solid_#d5ee9160] max-[767.001px]:rounded-[12px]
        rounded-[16px] max-[767.001px]:w-[clamp(72px,19vw,84px)] w-[clamp(96px,10vw,116px)] max-[767.001px]:p-1 p-[5px]
        [box-shadow:0_10px_28px_#10181270] max-[767.001px]:[&_img]:rounded-[8px] [&_img]:rounded-[11px] [&_img]:w-full
        [&_img]:h-auto [&_img]:block
      `}>
        <Image
          src="/wukai-memorial.webp"
          alt="徽剑（吴恺）生前照片"
          width={440}
          height={520}
          sizes="(max-width: 767px) 84px, 116px"
        />
      </div>
    </header>
  );
}
