import Image from "next/image";
import Link from "next/link";

type SiteFooterProps = {
  action: { href: string; label: string };
};

export default function SiteFooter({ action }: SiteFooterProps) {
  const isFragmentLink = action.href.startsWith("#");
  const ActionLink = isFragmentLink ? "a" : Link;

  return (
    <footer className={`
      site-footer text-[#b3bbb6] tracking-normal [border-top:1px_solid_#ffffff20] flex-wrap justify-between
      items-center gap-y-3 gap-x-6 w-[min(1296px,90%)] min-h-0 my-0 mx-auto py-6 px-0 text-[13px] font-normal flex
      max-[680.001px]:[&_p]:[order:1] max-[680.001px]:[&_p]:w-full [&_p]:m-0
    `}>
      <Link href="/" className={`site-footer-brand text-[#e6eadd] items-center gap-2 min-h-11 text-[16px] font-bold inline-flex`} aria-label="反诈英雄网首页">
        <Image src="/brand-light.webp" alt="" width={26} height={26} />
        反诈英雄网
      </Link>
      <p>纪念与电诈恶势力抗争、为守护人民而付出的英雄。</p>
      <ActionLink href={action.href} className={`
        site-footer-action min-h-11 text-[var(--case-accent,#d5ee91)] [border:1px_solid_#ffffff32] rounded-[6px]
        items-center gap-2 py-0 px-3 font-bold inline-flex hover:bg-[#ffffff0d] hover:[border-color:currentColor]
      `}>
        <span aria-hidden="true">{isFragmentLink ? "↑" : "←"}</span>
        {action.label}
      </ActionLink>
    </footer>
  );
}
