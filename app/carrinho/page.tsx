import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { brl, getProduct } from "../lib/products";

export const metadata: Metadata = {
  title: "Sacola — Cia do Couro",
};

// Itens mock no carrinho (produto + variação escolhida + quantidade).
// Substituir por estado/carrinho real quando o backend existir.
const cartItems = [
  { slug: "carteira-slim-bicolor", options: "Cor: Caramelo", qty: 1 },
  { slug: "cinto-trancado-marrom", options: "Tamanho: M", qty: 2 },
];

export default function CarrinhoPage() {
  const items = cartItems
    .map((ci) => {
      const product = getProduct(ci.slug);
      if (!product) return null;
      return { ...ci, product, lineTotal: product.price * ci.qty };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = items.reduce((sum, it) => sum + it.lineTotal, 0);
  const freteGratis = subtotal >= 350;
  const isEmpty = items.length === 0;

  return (
    <>
      <SiteHeader />

      <section className="bg-ink px-15 pb-20 pt-14">
        <h1 className="mb-2 font-serif text-[48px] font-light italic leading-none text-cream">
          Sua sacola
        </h1>
        <p className="mb-12 font-sans text-[13px] font-light text-mocha">
          {isEmpty
            ? "Sua sacola está vazia."
            : `${items.length} ${items.length === 1 ? "item" : "itens"} na sacola.`}
        </p>

        {isEmpty ? (
          <div className="border border-gold/[.08] bg-card py-24 text-center">
            <p className="mb-6 font-serif text-[28px] font-light italic text-cream">
              Nada por aqui ainda.
            </p>
            <Link
              href="/comprar"
              className="inline-block bg-gold px-10 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[.16em] text-ink transition-opacity hover:opacity-90"
            >
              Explorar a coleção
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-[1fr_360px] gap-12">
            {/* Lista de itens */}
            <div>
              {items.map((it) => (
                <div
                  key={it.slug}
                  className="grid grid-cols-[110px_1fr_auto] items-center gap-6 border-b border-gold/[.07] py-7"
                >
                  <Link href={`/produto/${it.slug}`}>
                    <ImagePlaceholder
                      variant={it.product.variant}
                      iconSize={22}
                      className="h-[110px] w-[110px]"
                    />
                  </Link>

                  <div>
                    <div className="mb-1 font-sans text-[9px] uppercase tracking-[.16em] text-gold">
                      {it.product.categoryLabel}
                    </div>
                    <Link
                      href={`/produto/${it.slug}`}
                      className="font-serif text-[22px] font-medium leading-tight text-cream transition-colors hover:text-gold"
                    >
                      {it.product.name}
                    </Link>
                    <div className="mt-1.5 font-sans text-[12px] font-light text-taupe-2">
                      {it.options}
                    </div>

                    <div className="mt-4 flex items-center gap-5">
                      <div className="flex items-center border border-gold/25">
                        <button
                          aria-label="Diminuir"
                          className="px-3 py-1.5 font-sans text-[14px] text-taupe-2 transition-colors hover:text-cream"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-sans text-[13px] text-cream">
                          {it.qty}
                        </span>
                        <button
                          aria-label="Aumentar"
                          className="px-3 py-1.5 font-sans text-[14px] text-taupe-2 transition-colors hover:text-cream"
                        >
                          +
                        </button>
                      </div>
                      <button className="font-sans text-[11px] font-light uppercase tracking-[.1em] text-mocha transition-colors hover:text-gold">
                        Remover
                      </button>
                    </div>
                  </div>

                  <div className="text-right font-sans text-[16px] text-cream">
                    {brl(it.lineTotal)}
                  </div>
                </div>
              ))}

              <Link
                href="/comprar"
                className="mt-8 inline-block font-sans text-[11px] uppercase tracking-[.12em] text-mocha transition-colors hover:text-gold"
              >
                ← Continuar comprando
              </Link>
            </div>

            {/* Resumo */}
            <aside className="h-fit border border-gold/[.08] bg-card p-8">
              <h2 className="mb-7 font-serif text-[24px] font-normal text-cream">
                Resumo
              </h2>

              <div className="flex items-center justify-between border-b border-gold/[.07] pb-4">
                <span className="font-sans text-[13px] font-light text-taupe-2">
                  Subtotal
                </span>
                <span className="font-sans text-[14px] text-cream">
                  {brl(subtotal)}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-gold/[.07] py-4">
                <span className="font-sans text-[13px] font-light text-taupe-2">
                  Frete
                </span>
                <span className="font-sans text-[13px] text-taupe-2">
                  {freteGratis ? (
                    <span className="text-gold">Grátis</span>
                  ) : (
                    "Calculado no checkout"
                  )}
                </span>
              </div>

              <div className="flex items-center justify-between py-5">
                <span className="font-sans text-[14px] text-cream">Total</span>
                <span className="font-serif text-[26px] font-medium text-cream">
                  {brl(subtotal)}
                </span>
              </div>

              {!freteGratis && (
                <p className="mb-5 font-sans text-[11px] font-light leading-[1.6] text-cocoa">
                  Faltam {brl(350 - subtotal)} para frete grátis.
                </p>
              )}

              <Link
                href="/checkout"
                className="block bg-gold py-4 text-center font-sans text-[11px] font-medium uppercase tracking-[.18em] text-ink transition-opacity hover:opacity-90"
              >
                Finalizar compra
              </Link>

              <p className="mt-5 text-center font-sans text-[11px] font-light text-cocoa">
                Pagamento via Pix ou cartão · Compra segura
              </p>
            </aside>
          </div>
        )}
      </section>

      <SiteFooter />
    </>
  );
}
