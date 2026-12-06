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
    <html lang="zh-CN" data-scroll-behavior="smooth">
      <head>
        <style id="proposal-support-state" />
        <script dangerouslySetInnerHTML={{ __html: proposalSupportBootstrap }} />
        <style id="refresh-layout" />
        <script dangerouslySetInnerHTML={{ __html: `
          if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
            const previousRestoration = history.scrollRestoration;
            history.scrollRestoration = "manual";

            const { pathname, search, hash } = location;
            if (pathname === "/criminals" && hash) {
              history.replaceState(history.state, "", pathname + search);
            }

            const isHistoryOrComments = pathname === "/heroes/huijian/memorial/history" ||
              pathname.startsWith("/criminals/comments/");
            const isMobile = matchMedia("(max-width: 767px), (hover: none) and (pointer: coarse)").matches;
            const refreshLayout = isHistoryOrComments && isMobile
              ? document.getElementById("refresh-layout")?.sheet : null;
            // Keep the first paint out of the old scroll range while the document finishes reloading.
            refreshLayout?.insertRule(".history-page, .proposal-comments-page { position: fixed; inset: 0 0 auto; }");

            const resetScroll = () => {
              window.scrollTo({ top: 0, left: 0, behavior: "instant" });
              // The browser can still adjust the scroll position after pageshow.
              requestAnimationFrame(() => {
                window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                refreshLayout?.deleteRule(0);
                history.scrollRestoration = previousRestoration;
              });
            };

            window.addEventListener("pageshow", resetScroll, { once: true });
          }
        ` }} />
      </head>
      <body>
        {children}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
