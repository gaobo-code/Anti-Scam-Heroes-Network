"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";

export default function AdminContent({ children }: { children: ReactNode }) {
  const segment = useSelectedLayoutSegment();
  return <main className="admin-content" data-admin-page={segment ?? "memorial-review"}>{children}</main>;
}
