import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ImagePlaceholder } from "../../components/ImagePlaceholder";
import { ProductCard } from "../../components/ProductCard";
import { ProductPurchasePanel } from "../../components/ProductPurchasePanel";
import {
  products,
  getProduct,
  getProductsByCategory,
} from "../../lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Produto não encontrado — Cia do Couro" };
  return {
    title: `${product.name} — Cia do Couro`,
    description: product.description,
  };
}

export default async function ProdutoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  // Galeria mock: imagem principal + miniaturas.
  const gallery = [0, 1, 2, 3];

  return (
    <>
      <SiteHeader active="/comprar" />

      {/* Breadcrumb */}
      <div className="border-b border-gold/[.05] bg-ink px-15 py-4">
        <nav className="flex items-center gap-2 font-sans text-[11px] font-light text-mocha">
          <Link href="/" className="transition-colors hover:text-taupe-2">
            Início
          </Link>
          <span>/</span>
          <Link href="/comprar" className="transition-colors hover:text-taupe-2">
            Comprar
          </Link>
          <span>/</span>
          <Link
            href={`/comprar?categoria=${product.category}`}
            className="transition-colors hover:text-taupe-2"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-taupe-2">{product.name}</span>
        </nav>
      </div>

      {/* Produto */}
      <section className="grid grid-cols-2 gap-14 bg-ink px-15 py-14">
        {/* Galeria */}
        <div>
          <ImagePlaceholder
            variant={product.variant}
            label="foto principal"
            iconSize={40}
            className="mb-3 h-[520px]"
          />
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((i) => (
              <ImagePlaceholder
                key={i}
                variant={i % 2 === 0 ? "a" : "b"}
                iconSize={18}
                className="h-[110px] cursor-pointer opacity-80 transition-opacity hover:opacity-100"
              />
            ))}
          </div>
        </div>

        {/* Painel de compra (cliente) */}
        <div className="flex items-center">
          <ProductPurchasePanel product={product} />
        </div>
      </section>

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="border-t border-gold/[.07] bg-ink-night px-15 py-20">
          <h2 className="mb-12 font-serif text-[36px] font-normal text-cream">
            Você também pode gostar
          </h2>
          <div className="grid grid-cols-3 gap-x-7 gap-y-12">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <SiteFooter />
    </>
  );
}
