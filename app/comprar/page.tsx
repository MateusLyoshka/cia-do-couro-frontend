import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { ProductCard } from "../components/ProductCard";
import { SearchIcon } from "../components/icons";
import { categories, products, getProductsByCategory } from "../lib/products";

export const metadata: Metadata = {
  title: "Comprar — Cia do Couro",
  description:
    "Carteiras, bolsas, cintos e acessórios em couro feitos à mão. Explore a coleção.",
};

export default async function ComprarPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; q?: string }>;
}) {
  const { categoria, q } = await searchParams;

  // Filtro server-side por categoria (search params), conforme docs do Next.
  const base = categoria ? getProductsByCategory(categoria) : products;
  const query = (q ?? "").trim().toLowerCase();
  const list = query
    ? base.filter((p) => p.name.toLowerCase().includes(query))
    : base;

  const activeCategory = categories.find((c) => c.slug === categoria);

  return (
    <>
      <SiteHeader active="/comprar" />

      {/* Cabeçalho da página */}
      <section className="border-b border-gold/[.07] bg-ink-night px-15 py-16">
        <div className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[.28em] text-gold">
          Coleção
        </div>
        <h1 className="mb-4 font-serif text-[56px] font-light italic leading-none text-cream">
          {activeCategory ? activeCategory.name : "Todos os produtos"}
        </h1>
        <p className="max-w-[520px] font-sans text-[14px] font-light leading-[1.8] text-taupe-2">
          Peças em couro curtido vegetalmente, feitas à mão para durar. Cada item
          pode ter variações de cor e tamanho.
        </p>
      </section>

      <div className="grid grid-cols-[240px_1fr] gap-12 bg-ink px-15 py-14">
        {/* Filtros / categorias */}
        <aside>
          {/* Busca */}
          <form action="/comprar" className="mb-10">
            <div className="mb-2.5 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
              Buscar
            </div>
            <div className="relative">
              <input
                name="q"
                defaultValue={q ?? ""}
                placeholder="O que você procura?"
                className="block w-full box-border border-0 border-b border-gold/20 bg-transparent py-2.5 pr-7 font-sans text-[13px] font-light text-cream"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-mocha-2 transition-colors hover:text-gold"
              >
                <SearchIcon width={15} height={15} />
              </button>
            </div>
            {categoria && <input type="hidden" name="categoria" value={categoria} />}
          </form>

          {/* Categorias */}
          <div className="mb-2.5 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
            Categorias
          </div>
          <nav className="flex flex-col gap-3">
            <Link
              href="/comprar"
              className={
                !categoria
                  ? "font-sans text-[13px] text-gold"
                  : "font-sans text-[13px] font-light text-taupe-2 transition-colors hover:text-cream"
              }
            >
              Todos
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/comprar?categoria=${c.slug}`}
                className={
                  categoria === c.slug
                    ? "font-sans text-[13px] text-gold"
                    : "font-sans text-[13px] font-light text-taupe-2 transition-colors hover:text-cream"
                }
              >
                {c.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Grade de produtos */}
        <div>
          <div className="mb-8 flex items-baseline justify-between border-b border-gold/[.07] pb-4">
            <span className="font-sans text-[12px] font-light text-mocha">
              {list.length} {list.length === 1 ? "produto" : "produtos"}
              {query && (
                <>
                  {" "}
                  para <span className="text-cream">&ldquo;{q}&rdquo;</span>
                </>
              )}
            </span>
          </div>

          {list.length > 0 ? (
            <div className="grid grid-cols-3 gap-x-7 gap-y-12">
              {list.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="mb-4 font-serif text-[26px] font-light italic text-cream">
                Nenhum produto encontrado.
              </p>
              <Link
                href="/comprar"
                className="font-sans text-[11px] uppercase tracking-[.15em] text-gold"
              >
                Ver todos os produtos →
              </Link>
            </div>
          )}
        </div>
      </div>

      <SiteFooter />
    </>
  );
}
