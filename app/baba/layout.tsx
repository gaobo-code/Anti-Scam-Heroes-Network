import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "网站管理后台",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`
    admin [--admin-ink:#171b32] [--admin-muted:#62697d] [--admin-accent:#4c3ad2] [--admin-border:#e3e5ef]
    [--admin-background:#f4f5fa] min-h-dvh text-[var(--admin-ink)] [background:var(--admin-background)]
    [font-family:system-ui,Microsoft_YaHei,PingFang_SC,sans-serif] [&_button]:cursor-pointer
    [&_:is(input,_button,_a):focus-visible]:[outline:2px_solid_var(--admin-accent)]
    [&_:is(input,_button,_a):focus-visible]:[outline-offset:3px]
  `}>{children}</div>;
}
