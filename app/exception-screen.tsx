import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type ExceptionScreenProps = {
  code?: "404" | "500";
  heading: string;
  description: string;
  recovery?: ReactNode;
};

export default function ExceptionScreen({
  code,
  heading,
  description,
  recovery,
}: ExceptionScreenProps) {
  return (
    <div className="exception-screen">
      {/* Use the same cacheable stylesheet as the standalone offline document. */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/exception-screen.css" precedence="default" />
      <header className="exception-header">
        <div className="exception-brand">
          <Image src="/brand-light.webp" alt="" width={36} height={36} unoptimized />
          <span>反诈英雄网</span>
        </div>
      </header>
      <main className="exception-main">
        <div className="exception-copy">
          {code && <p className="exception-code">{code}</p>}
          <h1>{heading}</h1>
          <p className="exception-description">{description}</p>
          <div className="exception-actions">
            {recovery}
            <Link
              className={recovery ? "exception-secondary" : "exception-primary"}
              href="/"
              prefetch={false}
            >
              返回首页 <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="exception-visual" aria-hidden="true">
          <span className={code === "404" ? "exception-mark exception-mark--link" : "exception-mark exception-mark--error"} />
        </div>
      </main>
    </div>
  );
}
