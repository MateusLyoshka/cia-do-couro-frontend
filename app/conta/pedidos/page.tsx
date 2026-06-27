import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ImagePlaceholder } from "../../components/ImagePlaceholder";
import { brl, getProduct } from "../../lib/products";

export const metadata: Metadata = {
  title: "Meus pedidos — Cia do Couro",
};

type OrderStatus = "Em separação" | "Enviado" | "Entregue";

const statusStyle: Record<OrderStatus, string> = {
  "Em separação": "border-gold/40 text-gold",
  Enviado: "border-taupe/40 text-taupe",
  Entregue: "border-green-700/40 text-green-600",
};

// Pedidos mock — virão da API quando o backend existir.
const orders = [
  {
    id: "CDC-10428",
    date: "18 jun 2026",
    status: "Enviado" as OrderStatus,
    tracking: "BR123456789BR",
    items: [
      { slug: "carteira-slim-bicolor", options: "Cor: Caramelo", qty: 1 },
      { slug: "porta-chaves-gravado", options: "Cor: Preto", qty: 1 },
    ],
  },
  {
    id: "CDC-10391",
    date: "02 jun 2026",
    status: "Entregue" as OrderStatus,
    tracking: "BR987654321BR",
    items: [{ slug: "bolsa-mensageiro-artesanal", options: "Cor: Café · Média", qty: 1 }],
  },
];

export default function MeusPedidosPage() {
  const enriched = orders.map((o) => {
    const items = o.items
      .map((ci) => {
        const product = getProduct(ci.slug);
        if (!product) return null;
        return { ...ci, product, lineTotal: product.price * ci.qty };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
    const total = items.reduce((sum, it) => sum + it.lineTotal, 0);
    return { ...o, items, total };
  });

  return (
    <>
      <SiteHeader />

      <section className="bg-ink px-15 pb-20 pt-14">
        <div className="mb-12 flex items-end justify-between border-b border-gold/[.07] pb-7">
          <div>
            <h1 className="mb-2 font-serif text-[44px] font-light italic leading-none text-cream">
              Meus pedidos
            </h1>
            <p className="font-sans text-[13px] font-light text-mocha">
              Acompanhe o status e o rastreio das suas compras.
            </p>
          </div>
          <Link
            href="/comprar"
            className="font-sans text-[11px] uppercase tracking-[.12em] text-gold"
          >
            Comprar novamente →
          </Link>
        </div>

        {enriched.length === 0 ? (
          <div className="border border-gold/[.08] bg-card py-24 text-center">
            <p className="mb-6 font-serif text-[28px] font-light italic text-cream">
              Você ainda não fez pedidos.
            </p>
            <Link
              href="/comprar"
              className="inline-block bg-gold px-10 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[.16em] text-ink transition-opacity hover:opacity-90"
            >
              Explorar a coleção
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-7">
            {enriched.map((o) => (
              <article
                key={o.id}
                className="border border-gold/[.08] bg-card"
              >
                <header className="flex items-center justify-between border-b border-gold/[.07] px-8 py-5">
                  <div className="flex items-center gap-8">
                    <div>
                      <div className="font-sans text-[9px] uppercase tracking-[.18em] text-mocha">
                        Pedido
                      </div>
                      <div className="font-sans text-[14px] text-cream">
                        {o.id}
                      </div>
                    </div>
                    <div>
                      <div className="font-sans text-[9px] uppercase tracking-[.18em] text-mocha">
                        Data
                      </div>
                      <div className="font-sans text-[14px] text-cream">
                        {o.date}
                      </div>
                    </div>
                    <div>
                      <div className="font-sans text-[9px] uppercase tracking-[.18em] text-mocha">
                        Total
                      </div>
                      <div className="font-sans text-[14px] text-cream">
                        {brl(o.total)}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`border px-4 py-1.5 font-sans text-[10px] uppercase tracking-[.12em] ${statusStyle[o.status]}`}
                  >
                    {o.status}
                  </span>
                </header>

                <div className="flex flex-col gap-4 px-8 py-6">
                  {o.items.map((it) => (
                    <div key={it.slug} className="flex items-center gap-4">
                      <ImagePlaceholder
                        variant={it.product.variant}
                        iconSize={16}
                        className="h-[56px] w-[56px]"
                      />
                      <div className="flex-1">
                        <Link
                          href={`/produto/${it.slug}`}
                          className="font-serif text-[16px] font-medium text-cream transition-colors hover:text-gold"
                        >
                          {it.product.name}
                        </Link>
                        <div className="font-sans text-[11px] font-light text-mocha">
                          {it.options} · Qtd {it.qty}
                        </div>
                      </div>
                      <span className="font-sans text-[13px] text-cream">
                        {brl(it.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>

                <footer className="flex items-center justify-between border-t border-gold/[.07] px-8 py-4">
                  <span className="font-sans text-[11px] font-light text-mocha">
                    Rastreio: <span className="text-taupe-2">{o.tracking}</span>
                  </span>
                  <button className="font-sans text-[11px] uppercase tracking-[.12em] text-gold">
                    Acompanhar entrega →
                  </button>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      <SiteFooter />
    </>
  );
}
