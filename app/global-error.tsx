"use client";

import ExceptionScreen from "./exception-screen";

export default function GlobalError() {
  return (
    <html lang="zh-CN">
      <head>
        <title>网站暂时无法打开｜反诈英雄网</title>
        <meta name="theme-color" content="#171c20" />
      </head>
      <body style={{ margin: 0, background: "#171c20" }}>
        <ExceptionScreen
          code="500"
          heading="网站暂时无法打开"
          description="网站遇到了临时问题。你可以重新加载当前页面，或稍后再访问。"
          recovery={
            <button
              className="exception-primary"
              type="button"
              onClick={() => window.location.reload()}
            >
              重新加载 <span aria-hidden="true">↻</span>
            </button>
          }
        />
      </body>
    </html>
  );
}
