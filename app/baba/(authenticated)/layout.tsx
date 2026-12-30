import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { requireAdmin } from "@/lib/admin-session";
import { logout } from "../actions";
import AdminContent from "./admin-content";
import AdminNavigation, { AdminPageTitle } from "./admin-navigation";
import { AdminToastProvider } from "./admin-toast";

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <Suspense fallback={<main className={`admin-loading [place-items:center] min-h-dvh p-[clamp(20px,5vw,72px)] grid`} role="status">正在验证登录状态…</main>}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}

async function DashboardShell({ children }: Readonly<{ children: ReactNode }>) {
  const admin = await requireAdmin();
  const account = (
    <div className={`
      admin-account text-[var(--admin-muted)] items-center gap-3 text-[.875rem] flex [&_button]:min-h-9
      [&_button]:text-[var(--admin-ink)] [&_button]:whitespace-nowrap [&_button]:[border:1px_solid_#d9dcea]
      [&_button]:rounded-[8px] [&_button]:py-1.5 [&_button]:px-2.5 [&_button:hover]:bg-[#f5f2ff]
      [&_button:hover]:[border-color:#c6bdf7]
      max-[720.001px]:[.admin-menu-drawer_&]:[border-top:1px_solid_var(--admin-border)]
      max-[720.001px]:[.admin-menu-drawer_&]:[overflow-wrap:anywhere] max-[720.001px]:[.admin-menu-drawer_&]:mt-auto
      max-[720.001px]:[.admin-menu-drawer_&]:pt-4 max-[720.001px]:[.admin-menu-drawer_&_form]:ml-auto
      max-[720.001px]:[.admin-menu-drawer_&_button]:min-h-11
    `}>
      <span className={`admin-avatar w-[33px] h-[33px] text-[var(--admin-accent)] bg-[#eeebff] rounded-full [place-items:center] font-[750] grid`} aria-hidden="true">{admin.username.slice(0, 1).toUpperCase()}</span>
      <span>{admin.username}</span>
      <form action={logout}><button type="submit">退出登录</button></form>
    </div>
  );

  return (
    <div className={`
      admin-shell grid-rows-[auto_1fr] max-[720.001px]:grid-cols-[minmax(0,1fr)] grid-cols-[244px_minmax(0,1fr)]
      h-dvh grid overflow-hidden
    `}>
      <aside className={`
        admin-sidebar max-[720.001px]:[border-inline-end:0] [border-inline-end:1px_solid_var(--admin-border)]
        max-[720.001px]:[border-bottom:1px_solid_var(--admin-border)] bg-[#fff] max-[720.001px]:flex-row flex-col
        max-[720.001px]:[grid-row:auto] [grid-row:1/-1] max-[720.001px]:justify-between max-[720.001px]:items-center
        max-[720.001px]:gap-3 gap-7 max-[720.001px]:py-3 max-[720.001px]:px-3.5 py-6 px-4 flex
      `}>
        <p className={`admin-brand items-center gap-2.5 m-0 max-[720.001px]:px-0 px-1.5 text-[.95rem] font-[750] flex`}><span className={`
          admin-mark [background:linear-gradient(145deg,#7863f4,#4b33cb)] rounded-[13px] flex-none [place-items:center]
          w-[45px] h-[45px] inline-grid [box-shadow:0_6px_13px_#533bd333] [&::before]:[content:""]
          [&::before]:text-[#fff]
          [&::before]:[background:linear-gradient(currentColor,currentColor)_0_4px/100%_1.5px_no-repeat]
          [&::before]:[border:1.5px_solid] [&::before]:rounded-[4px] [&::before]:w-[17px] [&::before]:h-[17px]
          [&::before]:block [.admin-brand_&]:rounded-[10px] [.admin-brand_&]:w-[35px] [.admin-brand_&]:h-[35px]
        `} aria-hidden="true" />网站管理后台</p>
        <AdminNavigation>{account}</AdminNavigation>
        <Link className={`
          admin-back w-fit text-[var(--admin-muted)] items-center gap-2 text-[.875rem] inline-flex
          hover:text-[var(--admin-accent)] [.admin-sidebar_&]:mt-auto [.admin-sidebar_&]:p-2.5
          max-[720.001px]:[.admin-sidebar_&]:hidden
        `} href="/"><span aria-hidden="true">←</span> 返回网站</Link>
      </aside>
      <header className={`
        admin-topbar [border-bottom:1px_solid_var(--admin-border)] bg-[#fff] justify-between items-center gap-3
        min-h-19 py-3 px-[clamp(16px,3vw,36px)] max-[720.001px]:hidden flex [&_h1]:m-0 [&_h1]:text-[1rem]
        [&_h1]:font-[750]
      `}>
        <AdminPageTitle />
        {account}
      </header>
      <AdminToastProvider>
        <AdminContent>{children}</AdminContent>
      </AdminToastProvider>
    </div>
  );
}
