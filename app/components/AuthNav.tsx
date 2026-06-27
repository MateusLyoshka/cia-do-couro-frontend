import Link from "next/link";
import { ChevronLeftIcon } from "./icons";

export function AuthNav({ backLabel, backHref }: { backLabel: string; backHref: string }) {
  return (
    <nav className="flex h-16 items-center justify-between border-b border-gold/10 bg-ink-deep px-15">
      <Link
        href="/"
        className="font-serif text-[20px] font-semibold uppercase tracking-[.32em] text-cream"
      >
        Cia do Couro
      </Link>
      <Link
        href={backHref}
        className="flex items-center gap-2 text-mocha transition-colors hover:text-taupe-2"
      >
        <ChevronLeftIcon width={14} height={14} />
        <span className="font-sans text-[11px] uppercase tracking-[.1em]">
          {backLabel}
        </span>
      </Link>
    </nav>
  );
}
