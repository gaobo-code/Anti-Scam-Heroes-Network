import type { Metadata, Viewport } from "next";
import { proposalList, proposalSupportEvent, proposalSupportStorageKey } from "@/lib/sentencing-proposals";
import { siteName, siteUrl } from "./seo";
import ServiceWorkerRegistration from "./service-worker-registration";
import "./globals.css";
import "./site-header.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteName,
  description: "记录并纪念为揭露诈骗、守护普通人而付出的反诈英雄。",
  appleWebApp: { capable: true, title: siteName },
};

export const viewport: Viewport = { themeColor: "#171c20" };

// Apply the saved choice before the support button hydrates.
const proposalSupportBootstrap = `(() => {
  const sheet = document.getElementById("proposal-support-state")?.sheet;
  if (!sheet) return;
  const storageKeys = ${JSON.stringify(proposalList.map(({ id }) => [id, proposalSupportStorageKey(id)]))};

  function update() {
    const supported = [];
    try {
      for (const [id, key] of storageKeys) {
        const status = localStorage.getItem(key);
        if (status === "1" || status === "supported") {
          supported.push('.proposal-summary-support button[data-loading-proposal="' + id + '"]');
        }
      }
    } catch {
      // The default colors apply when browser storage is unavailable.
    }
    if (sheet.cssRules.length) sheet.deleteRule(0);
    if (supported.length) {
      sheet.insertRule(supported.join(",") + " { " +
        "--loading-support-background: var(--supported-background); " +
        "--loading-support-border: var(--supported-border); " +
        "--loading-support-color: var(--case-accent); }");
    }
  }

  update();
  window.addEventListener("storage", update);
  window.addEventListener("${proposalSupportEvent}", update);
  window.addEventListener("pageshow", update);
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth" className={`
      scroll-smooth [scrollbar-gutter:stable] motion-reduce:scroll-auto data-[memorial-active]:scroll-auto
      max-xl:data-[memorial-active]:h-full max-xl:data-[memorial-active]:overflow-hidden
      max-xl:data-[memorial-active]:overscroll-none max-xl:data-[memorial-active]:[&_body]:h-full
      max-xl:data-[memorial-active]:[&_body]:overflow-hidden max-xl:data-[memorial-active]:[&_body]:overscroll-none
      has-[.text-entry-dialog[open]]:overflow-hidden has-[.text-entry-dialog[open]]:overscroll-none
      has-[.text-entry-dialog[open]]:[scrollbar-gutter:auto]
      has-[.text-entry-dialog[open]]:[&>body]:overflow-hidden has-[.text-entry-dialog[open]]:[&>body]:overscroll-none
      has-[.text-entry-dialog[open]]:[&>body]:[scrollbar-gutter:auto]
    `}>
      <head>
        <style id="proposal-support-state" />
        <script dangerouslySetInnerHTML={{ __html: proposalSupportBootstrap }} />
        <style id="refresh-layout" />
        <script dangerouslySetInnerHTML={{
          __html: `
          if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
           
            const { pathname, search, hash } = location;
            if (hash) {
              history.replaceState(history.state, "", pathname + search);
            }
          }
        ` }} />
      </head>
      <body className="m-0 bg-[var(--paper)] text-[var(--ink)] [font-family:Microsoft_YaHei,PingFang_SC,sans-serif]">
        {children}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
