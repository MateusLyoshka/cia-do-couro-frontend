import Link from "next/link";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { BagIcon } from "./icons";
import type { Product } from "../lib/products";

/** Cartão de produto usado no catálogo e nas vitrines. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group">
      <Link href={`/produto/${product.slug}`} className="block">
        <ImagePlaceholder
          variant={product.variant}
          label="foto produto"
          iconSize={24}
          className="mb-4.5 h-[300px]"
        />
      </Link>
      <div className="mb-[7px] font-sans text-[9px] uppercase tracking-[.16em] text-gold">
        {product.categoryLabel}
      </div>
      <Link href={`/produto/${product.slug}`}>
        <div className="mb-3 font-serif text-[21px] font-medium leading-tight text-cream transition-colors group-hover:text-gold">
          {product.name}
        </div>
      </Link>
      <div className="flex items-center justify-between">
        <span className="font-sans text-[16px] text-cream">
          {product.inStock ? (
            product.priceLabel
          ) : (
            <span className="text-mocha">Esgotado</span>
          )}
        </span>
        <Link
          href={`/produto/${product.slug}`}
          aria-label={`Ver ${product.name}`}
          className="flex h-9 w-9 items-center justify-center border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-ink"
        >
          <BagIcon width={15} height={15} />
        </Link>
      </div>
    </div>
  );
}
