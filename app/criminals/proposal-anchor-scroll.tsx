"use client";

import { useEffect } from "react";

export default function ProposalAnchorScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith("#proposal-")) return;

    document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);

  return null;
}
