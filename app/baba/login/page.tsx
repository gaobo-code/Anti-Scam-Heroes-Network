import type { Viewport } from "next";
import Link from "next/link";
import LoginForm from "./login-form";

export const viewport: Viewport = {
  interactiveWidget: "resizes-content",
};

export default function AdminLoginPage() {
  return (
    <main className={`
      admin-login [--admin-login-padding:clamp(20px,_5vw,_72px)] min-h-dvh p-[clamp(20px,5vw,72px)]
      [background:radial-gradient(ellipse_at_8%_2%,_#e7e5fc,_transparent_54%),_var(--admin-background)]
      [place-items:center] [padding-block-end:calc(var(--admin-login-padding)_+_var(--admin-keyboard-inset,0px))]
      grid
    `}>
      <div className={`
        admin-login-card bg-[#fff] [border:1px_solid_#fff] rounded-[28px] grid-cols-[1.14fr_1fr] w-[min(100%,1000px)]
        min-h-140 grid overflow-hidden [box-shadow:0_28px_80px_#29234e1c,0_3px_8px_#29234e0d]
      `}>
        <div className={`
          admin-login-art isolate
          [background:radial-gradient(at_80%_16%,#7963f8,#0000_60%),linear-gradient(140deg,#2b207e,#4431b8_48%,#1b1b53)]
          [place-items:center] min-w-0 p-12 grid relative overflow-hidden [&::before]:-z-1 [&::before]:[content:""]
          [&::before]:bg-[#0000]
          [&::before]:[background-image:linear-gradient(#fff1_1px,#0000_1px),linear-gradient(90deg,#fff1_1px,#0000_1px)]
          [&::before]:[background-position:0_0,0_0] [&::before]:[background-repeat:repeat,repeat]
          [&::before]:[background-size:34px_34px] [&::before]:[background-attachment:scroll,scroll]
          [&::before]:[background-origin:padding-box,padding-box] [&::before]:[background-clip:border-box,border-box]
          [&::before]:absolute [&::before]:inset-0 [&::before]:[mask-image:radial-gradient(#000,#0000_76%)]
          [&::after]:-z-1 [&::after]:[aspect-ratio:1] [&::after]:[content:""] [&::after]:[border:1px_solid_#e6dfff32]
          [&::after]:rounded-full [&::after]:w-[90%] [&::after]:absolute
          [&::after]:[box-shadow:0_0_0_35px_#e6dfff17,0_0_0_70px_#e6dfff10]
        `} aria-hidden="true">
          <div className={`
            admin-art-window [aspect-ratio:1.42] [background:linear-gradient(145deg,#f5f1ff38,#eae2ff14)]
            [border:1px_solid_#ece6ff77] rounded-[16px] [grid-template:34px_1fr/24%_1fr] w-[min(100%,340px)] grid
            overflow-hidden [transform:rotate(-9deg)] [box-shadow:12px_24px_48px_#130c5c75,inset_0_1px_#fff5]
          `}>
            <div className={`
              admin-art-toolbar [border-bottom:1px_solid_#ece6ff40] col-span-full items-center gap-1.5 p-3 flex
              [&_i]:bg-[#ede7ffad] [&_i]:rounded-full [&_i]:w-1.5 [&_i]:h-1.5
            `}><i /><i /><i /></div>
            <div className={`
              admin-art-rail [border-right:1px_solid_#ece6ff40] flex-col gap-[13px] pt-4.5 pr-3 pb-3 pl-3 flex
              [&_i]:bg-[#efeaff45] [&_i]:rounded-[4px] [&_i]:h-[7px] [&_i:first-child]:bg-[#efeaff9c]
            `}><i /><i /><i /></div>
            <div className={`
              admin-art-content [grid-template:1.2fr_1fr/repeat(2,1fr)] gap-2.5 p-3.5 grid [&_i]:bg-[#eee8ff22]
              [&_i]:[border:1px_solid_#ede7ff44] [&_i]:rounded-[9px]
              [&_i:first-child]:[background:linear-gradient(110deg,#f2edff66,#bbaaff27)] [&_i:first-child]:col-span-full
            `}><i /><i /><i /></div>
          </div>
        </div>
        <section className={`
          admin-login-panel content-center gap-[27px] p-[clamp(32px,5vw,60px)] grid [&_h1]:tracking-[-.055em]
          [&_h1]:mt-4.5 [&_h1]:mr-0 [&_h1]:mb-1.5 [&_h1]:ml-0 [&_h1]:text-[clamp(1.65rem,3vw,2.2rem)] [&_h1]:font-[750]
          [&_header_p]:text-[var(--admin-muted)] [&_header_p]:m-0 [&_header_p]:text-[.875rem]
        `} aria-labelledby="admin-login-title">
          <header>
            <span className={`
              admin-mark [background:linear-gradient(145deg,#7863f4,#4b33cb)] rounded-[13px] flex-none [place-items:center]
              w-[45px] h-[45px] inline-grid [box-shadow:0_6px_13px_#533bd333] [&::before]:[content:""]
              [&::before]:text-[#fff]
              [&::before]:[background:linear-gradient(currentColor,currentColor)_0_4px/100%_1.5px_no-repeat]
              [&::before]:[border:1.5px_solid] [&::before]:rounded-[4px] [&::before]:w-[17px] [&::before]:h-[17px]
              [&::before]:block [.admin-brand_&]:rounded-[10px] [.admin-brand_&]:w-[35px] [.admin-brand_&]:h-[35px]
            `} aria-hidden="true" />
            <h1 id="admin-login-title">网站管理后台</h1>
            <p>请使用管理员账号登录</p>
          </header>
          <LoginForm />
          <Link className={`
            admin-back w-fit text-[var(--admin-muted)] items-center gap-2 text-[.875rem] inline-flex
            hover:text-[var(--admin-accent)] [.admin-sidebar_&]:mt-auto [.admin-sidebar_&]:p-2.5
            max-[720.001px]:[.admin-sidebar_&]:hidden
          `} href="/"><span aria-hidden="true">←</span> 返回网站</Link>
        </section>
      </div>
    </main>
  );
}
