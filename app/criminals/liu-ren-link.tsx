import Link from "next/link";

export const liuRenLinkId = "liu-ren-profile-link";

export default function LiuRenLink({ from }: { from: "criminals" | "huijian" }) {
  return (
    <Link
      id={liuRenLinkId}
      className={`
        liu-ren-title-link [--name-accent:var(--case-accent,var(--lime,#d5ee91))] text-[var(--name-accent)]
        [text-decoration:underline] [text-decoration-color:color-mix(in_srgb,_var(--name-accent)_75%,_transparent)]
        [text-underline-offset:.2em] whitespace-nowrap scroll-mt-6 [text-decoration-thickness:1px]
        hover:[text-decoration-color:var(--name-accent)]
      `}
      href={{ pathname: "/criminals/liu-ren", query: { from } }}
    >
      刘忍
    </Link>
  );
}
