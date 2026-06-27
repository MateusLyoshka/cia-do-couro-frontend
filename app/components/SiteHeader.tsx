import Link from "next/link";
import { SearchIcon, UserIcon, BagIcon } from "./icons";
import { AuthTrigger } from "./AuthTrigger";

const links = [
  { label: "Início", href: "/" },
  { label: "Comprar", href: "/comprar" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

/**
 * Cabeçalho global. `active` recebe o href da página atual para destacar o
 * link correspondente (mantém o componente como Server Component).
 */
export function SiteHeader({ active = "/" }: { active?: string }) {
  return (
    <nav className="flex h-18 items-center justify-between border-b border-gold/12 bg-ink px-15">
      <Link
        href="/"
        className="font-serif text-[21px] font-semibold uppercase tracking-[.32em] text-cream"
      >
        Cia do Couro
      </Link>

      <div className="flex items-center gap-10">
        {links.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            className={
              l.href === active
                ? "border-b border-gold/50 pb-0.5 font-sans text-[11px] font-medium uppercase tracking-[.12em] text-gold"
                : "font-sans text-[11px] uppercase tracking-[.12em] text-taupe-2 transition-colors hover:text-cream"
            }
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-7">
        <Link
          href="/comprar"
          aria-label="Buscar"
          className="text-taupe-3 transition-colors hover:text-cream"
        >
          <SearchIcon width={17} height={17} />
        </Link>
        <AuthTrigger
          ariaLabel="Minha conta"
          className="text-taupe-3 transition-colors hover:text-cream"
        >
          <UserIcon width={17} height={17} />
        </AuthTrigger>
        <Link href="/carrinho" aria-label="Sacola" className="relative text-gold">
          <BagIcon width={17} height={17} />
          <span className="absolute -right-[7px] -top-[7px] flex h-4 w-4 items-center justify-center rounded-full bg-gold font-sans text-[9px] font-semibold text-ink">
            0
          </span>
        </Link>
      </div>
    </nav>
  );
}
