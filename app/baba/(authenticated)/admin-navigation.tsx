"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

const adminPages = [
  { href: "/baba", label: "内容审核" },
  { href: "/baba/sentencing-proposals", label: "判刑主张" },
];

export function AdminPageTitle() {
  const pathname = usePathname();
  return <h1>{adminPages.find(({ href }) => href === pathname)?.label ?? "网站管理后台"}</h1>;
}

export default function AdminNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeMenu = () => drawer.current?.close();

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 720px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) drawer.current?.close();
    };

    mobile.addEventListener("change", closeOnDesktop);
    return () => mobile.removeEventListener("change", closeOnDesktop);
  }, []);

  const links = adminPages.map(({ href, label }) => (
    <Link className={`
      admin-nav-link min-h-[43px] text-[var(--admin-muted)] rounded-[9px] items-center gap-2.5 py-2 px-3
      text-[.875rem] font-bold flex [&[aria-current="page"]]:text-[var(--admin-accent)]
      [&[aria-current="page"]]:bg-[#e6e0ff] hover:text-[var(--admin-accent)] hover:bg-[#e6e0ff]
    `} key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenu}>
      <span className={`
        admin-nav-icon [content:""] [background:linear-gradient(currentColor,currentColor)_0_4px/100%_1.5px_no-repeat]
        [border:1.5px_solid] rounded-[4px] w-[17px] h-[17px] block
      `} aria-hidden="true" />{label}
    </Link>
  ));

  return (
    <>
      <nav className={`admin-desktop-nav max-[720.001px]:hidden`} aria-label="后台导航">{links}</nav>
      <button
        ref={trigger}
        type="button"
        className={`
          admin-menu-trigger [border:1px_solid_var(--admin-border)] min-h-10 text-[var(--admin-accent)] rounded-[8px]
          max-[720.001px]:flex-none max-[720.001px]:items-center max-[720.001px]:gap-1.5 py-1.5 px-2.5 text-[.875rem]
          font-bold max-[720.001px]:inline-flex hidden
        `}
        aria-haspopup="dialog"
        aria-controls="admin-menu"
        onClick={() => drawer.current?.showModal()}
      >
        <span className={`
          admin-menu-icon [background:linear-gradient(currentColor,currentColor)_50%/100%_2px_no-repeat]
          [border-block:2px_solid] w-[15px] h-3
        `} aria-hidden="true" />菜单
      </button>
      <dialog
        ref={drawer}
        id="admin-menu"
        className={`
          admin-menu-drawer w-[min(82vw,320px)] max-w-[none] h-dvh max-h-[none] pt-[max(16px,_env(safe-area-inset-top))]
          pr-[max(16px,_env(safe-area-inset-right))] pb-4 pl-4 [border:0]
          [border-inline-start:1px_solid_var(--admin-border)] text-[var(--admin-ink)] overscroll-contain bg-[#fff] m-0
          fixed [inset:0_0_0_auto] [box-shadow:-12px_0_36px_#171b3229] [&::backdrop]:bg-[#171b3273]
          max-[720.001px]:[&[open]]:pb-[max(16px,_env(safe-area-inset-bottom))] max-[720.001px]:[&[open]]:flex-col
          max-[720.001px]:[&[open]]:flex
        `}
        aria-labelledby="admin-menu-title"
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right) closeMenu();
        }}
      >
        <header className={`admin-menu-header justify-between items-center gap-2 mb-4.5 flex [&_h2]:m-0 [&_h2]:text-[1rem] [&_h2]:font-[750]`}>
          <h2 id="admin-menu-title">后台菜单</h2>
          <button type="button" className={`
            admin-menu-close [border:1px_solid_var(--admin-border)] min-h-10 text-[var(--admin-accent)] rounded-[8px]
            py-1.5 px-2.5 text-[.875rem] font-bold
          `} onClick={closeMenu}>关闭</button>
        </header>
        <nav aria-label="后台导航">{links}</nav>
        {children}
      </dialog>
    </>
  );
}
