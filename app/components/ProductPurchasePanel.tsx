"use client";

import { useState } from "react";
import Link from "next/link";
import { BagIcon } from "./icons";
import type { Product } from "../lib/products";

/**
 * Painel de compra (cliente): seleção de variação, quantidade e adicionar ao
 * carrinho. As ações ainda são mockadas — serão ligadas à API/estado de
 * carrinho quando o backend existir.
 */
export function ProductPurchasePanel({ product }: { product: Product }) {
  const { colors, sizes } = product.variations;

  const firstAvailable = (opts?: { label: string; available: boolean }[]) =>
    opts?.find((o) => o.available)?.label ?? null;

  const [color, setColor] = useState<string | null>(firstAvailable(colors));
  const [size, setSize] = useState<string | null>(firstAvailable(sizes));
  const [qty, setQty] = useState(1);

  const needsColor = !!colors?.length;
  const needsSize = !!sizes?.length;
  const ready =
    product.inStock && (!needsColor || !!color) && (!needsSize || !!size);

  return (
    <div>
      <div className="mb-2 font-sans text-[10px] uppercase tracking-[.18em] text-gold">
        {product.categoryLabel}
      </div>
      <h1 className="mb-4 font-serif text-[44px] font-normal leading-tight text-cream">
        {product.name}
      </h1>
      <div className="mb-8 font-sans text-[24px] font-light text-cream">
        {product.priceLabel}
      </div>

      <p className="mb-10 max-w-[440px] font-sans text-[14px] font-light leading-[1.85] text-taupe-2">
        {product.description}
      </p>

      {/* Cor */}
      {needsColor && (
        <div className="mb-7">
          <div className="mb-3 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
            Cor{color ? `: ${color}` : ""}
          </div>
          <div className="flex flex-wrap gap-3">
            {colors!.map((o) => (
              <button
                key={o.label}
                disabled={!o.available}
                onClick={() => setColor(o.label)}
                className={`border px-5 py-2 font-sans text-[12px] tracking-[.04em] transition-colors ${
                  color === o.label
                    ? "border-gold bg-gold/10 text-cream"
                    : o.available
                      ? "border-gold/25 text-taupe-2 hover:border-gold/60 hover:text-cream"
                      : "cursor-not-allowed border-gold/10 text-mocha-2 line-through"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tamanho */}
      {needsSize && (
        <div className="mb-7">
          <div className="mb-3 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
            Tamanho{size ? `: ${size}` : ""}
          </div>
          <div className="flex flex-wrap gap-3">
            {sizes!.map((o) => (
              <button
                key={o.label}
                disabled={!o.available}
                onClick={() => setSize(o.label)}
                className={`min-w-12 border px-4 py-2 font-sans text-[12px] tracking-[.04em] transition-colors ${
                  size === o.label
                    ? "border-gold bg-gold/10 text-cream"
                    : o.available
                      ? "border-gold/25 text-taupe-2 hover:border-gold/60 hover:text-cream"
                      : "cursor-not-allowed border-gold/10 text-mocha-2 line-through"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantidade */}
      <div className="mb-9">
        <div className="mb-3 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
          Quantidade
        </div>
        <div className="flex w-fit items-center border border-gold/25">
          <button
            onClick={() => setQty((n) => Math.max(1, n - 1))}
            aria-label="Diminuir"
            className="px-4 py-2 font-sans text-[16px] text-taupe-2 transition-colors hover:text-cream"
          >
            −
          </button>
          <span className="w-10 text-center font-sans text-[14px] text-cream">
            {qty}
          </span>
          <button
            onClick={() => setQty((n) => n + 1)}
            aria-label="Aumentar"
            className="px-4 py-2 font-sans text-[16px] text-taupe-2 transition-colors hover:text-cream"
          >
            +
          </button>
        </div>
      </div>

      {/* Ações */}
      <div className="flex items-center gap-4">
        <button
          disabled={!ready}
          className={`flex items-center gap-3 px-10 py-4 font-sans text-[11px] font-medium uppercase tracking-[.16em] transition-opacity ${
            ready
              ? "bg-gold text-ink hover:opacity-90"
              : "cursor-not-allowed bg-mocha-2/40 text-mocha"
          }`}
        >
          <BagIcon width={15} height={15} />
          {product.inStock ? "Adicionar à sacola" : "Esgotado"}
        </button>
        <Link
          href="/carrinho"
          className="font-sans text-[11px] uppercase tracking-[.1em] text-mocha transition-colors hover:text-gold"
        >
          Ver sacola →
        </Link>
      </div>

      <p className="mt-8 font-sans text-[11px] font-light leading-[1.7] text-cocoa">
        Frete calculado no checkout pelo seu CEP · Troca em até 7 dias.
      </p>
    </div>
  );
}
