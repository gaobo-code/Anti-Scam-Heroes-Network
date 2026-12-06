"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

const adminPages = [
  { href: "/baba", label: "祭奠记录审核" },
  { href: "/baba/comment-review", label: "评论审核" },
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
    <Link className="admin-nav-link" key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenu}>
      <span className="admin-nav-icon" aria-hidden="true" />{label}
    </Link>
  ));

  return (
    <>
      <nav className="admin-desktop-nav" aria-label="后台导航">{links}</nav>
      <button
        ref={trigger}
        type="button"
        className="admin-menu-trigger"
        aria-haspopup="dialog"
        aria-controls="admin-menu"
        onClick={() => drawer.current?.showModal()}
      >
        <span className="admin-menu-icon" aria-hidden="true" />菜单
      </button>
      <dialog
        ref={drawer}
        id="admin-menu"
        className="admin-menu-drawer"
        aria-labelledby="admin-menu-title"
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right) closeMenu();
        }}
      >
        <header className="admin-menu-header">
          <h2 id="admin-menu-title">后台菜单</h2>
          <button type="button" className="admin-menu-close" onClick={closeMenu}>关闭</button>
        </header>
        <nav aria-label="后台导航">{links}</nav>
        {children}
      </dialog>
    </>
  );
}
