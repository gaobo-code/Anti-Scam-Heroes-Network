"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";

export default function AdminContent({ children }: { children: ReactNode }) {
  const segment = useSelectedLayoutSegment();
  return <main className={`
    admin-content [border:1px_solid_var(--admin-border)] bg-[#fff] rounded-[16px] flex-col min-w-0 min-h-0
    m-[clamp(14px,3vw,36px)] p-[clamp(16px,3vw,32px)] flex [box-shadow:0_2px_5px_#22254306]
    [&:is([data-admin-page="content-review"],_[data-admin-page="sentencing-proposals"])]:rounded-none
    [&:is([data-admin-page="content-review"],_[data-admin-page="sentencing-proposals"])]:my-[clamp(8px,1.5vh,16px)]
    [&:is([data-admin-page="content-review"],_[data-admin-page="sentencing-proposals"])]:mx-[clamp(8px,2vw,24px)]
    [&[data-admin-page="content-review"]]:[scrollbar-gutter:stable]
    [&[data-admin-page="content-review"]]:[scrollbar-color:#7d7899_#f4f3fa]
    [&[data-admin-page="content-review"]]:py-[clamp(14px,2.5vh,24px)]
    [&[data-admin-page="content-review"]]:overflow-y-auto
    max-[720.001px]:[&[data-admin-page="sentencing-proposals"]]:px-5
    [&[data-admin-page="sentencing-proposals"]]:overflow-auto
    min-[720.001px]:[&[data-admin-page="sentencing-proposals"]]:[padding-inline-start:calc(clamp(16px,3vw,32px)_+_16px)]
  `} data-admin-page={segment ?? "content-review"}>{children}</main>;
}
