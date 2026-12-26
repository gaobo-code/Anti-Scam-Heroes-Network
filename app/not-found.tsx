import type { Metadata } from "next";
import ExceptionScreen from "./exception-screen";

export const metadata: Metadata = {
  title: "页面未找到｜反诈英雄网",
};

export default function NotFound() {
  return (
    <ExceptionScreen
      code="404"
      heading="这个页面找不到了"
      description="链接可能已失效，或页面已移动。"
    />
  );
}
