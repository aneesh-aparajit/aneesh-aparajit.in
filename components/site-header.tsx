"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, sheets, sheetFor } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

// A slim header on every page: who this is, the pages, and the theme switch.
// The current page is set heavier on the weight axis, never in a new colour.
export function SiteHeader() {
  const pathname = usePathname();
  const current = sheetFor(pathname);

  return (
    <header className="head">
      <Link href="/" className="head-id" aria-label={`${site.name}, home`}>
        {/* Decorative: the name sits right beside it. */}
        <Image className="head-avatar" src={site.avatar.src} alt="" width={64} height={64} priority />
        <span>{site.name}</span>
      </Link>
      <nav className="head-nav" aria-label="Pages">
        {sheets.map((s) => (
          <Link key={s.href} href={s.href} aria-current={s.href === current?.href ? "page" : undefined}>
            {s.label}
          </Link>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
