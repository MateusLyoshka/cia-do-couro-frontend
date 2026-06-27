import type { Metadata } from "next";
import Link from "next/link";
import { AuthNav } from "../components/AuthNav";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { CheckoutForm } from "../components/CheckoutForm";
import { brl, getProduct } from "../lib/products";

export const metadata: Metadata = {
  title: "Checkout — Cia do Couro",
};

// Mesmo carrinho mock usado em /carrinho.
const cartItems = [
  { slug: "carteira-slim-bicolor", options: "Cor: Caramelo", qty: 1 },
  { slug: "cinto-trancado-marrom", options: "Tamanho: M", qty: 2 },
];

export default function CheckoutPage() {
  const items = cartItems
    .map((ci) => {
      const product = getProduct(ci.slug);
      if (!product) return null;
      return { ...ci, product, lineTotal: product.price * ci.qty };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = items.reduce((sum, it) => sum + it.lineTotal, 0);

  return (
    <>
      <AuthNav backLabel="Voltar à sacola" backHref="/carrinho" />

      <div className="grid flex-1 grid-cols-[1fr_400px]">
        {/* Formulário */}
        <div className="bg-ink px-15 py-14">
          <h1 className="mb-10 font-serif text-[44px] font-light italic leading-none text-cream">
            Finalizar compra
          </h1>
          <div className="max-w-[640px]">
            <CheckoutForm />
          </div>
        </div>

        {/* Resumo do pedido */}
        <aside className="border-l border-gold/[.06] bg-ink-night px-10 py-14">
          <h2 className="mb-8 font-serif text-[24px] font-normal text-cream">
            Seu pedido
          </h2>

          <div className="mb-8 flex flex-col gap-5">
            {items.map((it) => (
              <div key={it.slug} className="flex items-center gap-4">
                <div className="relative">
                  <ImagePlaceholder
                    variant={it.product.variant}
                    iconSize={16}
                    className="h-[64px] w-[64px]"
                  />
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gold font-sans text-[10px] font-semibold text-ink">
                    {it.qty}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="font-serif text-[15px] font-medium leading-tight text-cream">
                    {it.product.name}
                  </div>
                  <div className="font-sans text-[11px] font-light text-mocha">
                    {it.options}
                  </div>
                </div>
                <span className="font-sans text-[13px] text-cream">
                  {brl(it.lineTotal)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gold/[.07] pt-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-sans text-[13px] font-light text-taupe-2">
                Subtotal
              </span>
              <span className="font-sans text-[13px] text-cream">
                {brl(subtotal)}
              </span>
            </div>
            <div className="mb-5 flex items-center justify-between">
              <span className="font-sans text-[13px] font-light text-taupe-2">
                Frete
              </span>
              <span className="font-sans text-[12px] font-light text-mocha">
                Selecione a opção
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-gold/[.07] pt-5">
              <span className="font-sans text-[14px] text-cream">Total</span>
              <span className="font-serif text-[26px] font-medium text-cream">
                {brl(subtotal)}
              </span>
            </div>
          </div>

          <p className="mt-8 font-sans text-[11px] font-light leading-[1.7] text-cocoa">
            O valor final, incluindo frete, é confirmado pelo servidor antes da
            cobrança. Troca em até 7 dias após o recebimento.
          </p>

          <Link
            href="/carrinho"
            className="mt-6 inline-block font-sans text-[11px] uppercase tracking-[.1em] text-mocha transition-colors hover:text-gold"
          >
            ← Editar sacola
          </Link>
        </aside>
      </div>
    </>
  );
}
