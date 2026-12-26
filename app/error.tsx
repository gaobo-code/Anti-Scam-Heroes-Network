"use client";

import ExceptionScreen from "./exception-screen";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <ExceptionScreen
      heading="页面加载失败"
      description="请重新加载当前页面，或返回首页继续浏览。"
      recovery={
        <button className="exception-primary" type="button" onClick={retry}>
          重新加载 <span aria-hidden="true">↻</span>
        </button>
      }
    />
  );
}
