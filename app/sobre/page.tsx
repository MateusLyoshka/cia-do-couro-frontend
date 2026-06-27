import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { ImagePlaceholder } from "../components/ImagePlaceholder";

export const metadata: Metadata = {
  title: "Sobre — Cia do Couro",
  description:
    "A história da Cia do Couro: artesanato em couro curtido vegetalmente desde 1992.",
};

const pillars = [
  {
    title: "Couro de verdade",
    text: "Trabalhamos com couro curtido vegetalmente, que envelhece com beleza e ganha personalidade com o uso.",
  },
  {
    title: "Feito à mão",
    text: "Cada peça passa pelas mãos de artesãos experientes — do corte à costura, com atenção a cada ponto.",
  },
  {
    title: "Para durar",
    text: "Acreditamos no oposto do descartável. Nossos produtos são pensados para acompanhar você por anos.",
  },
];

export default function SobrePage() {
  return (
    <>
      <SiteHeader active="/sobre" />

      {/* Hero */}
      <section className="grid min-h-[440px] grid-cols-[1fr_0.85fr] bg-ink">
        <div className="flex flex-col justify-center px-15">
          <div className="mb-7 font-sans text-[10px] font-medium uppercase tracking-[.28em] text-gold">
            Nossa história · Desde 1992
          </div>
          <h1 className="mb-7 font-serif text-[64px] font-light italic leading-[1.05] tracking-[-.01em] text-cream">
            Couro que conta
            <br />
            uma história.
          </h1>
          <p className="max-w-[480px] font-sans text-[15px] font-light leading-[1.85] text-taupe-2">
            A Cia do Couro nasceu de uma oficina pequena e de uma convicção
            simples: um bom artigo de couro é feito para durar e melhorar com o
            tempo. Mais de três décadas depois, seguimos fiéis a isso.
          </p>
        </div>
        <ImagePlaceholder
          variant="a"
          label="oficina / ambiente"
          iconSize={44}
          className="border-l border-gold/[.08]"
        />
      </section>

      {/* Pilares */}
      <section className="bg-ink-night px-15 py-20">
        <div className="grid grid-cols-3 gap-12">
          {pillars.map((p) => (
            <div key={p.title}>
              <div className="mb-5 h-px w-10 bg-gold" />
              <h2 className="mb-4 font-serif text-[28px] font-medium leading-tight text-cream">
                {p.title}
              </h2>
              <p className="font-sans text-[14px] font-light leading-[1.85] text-taupe-2">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Texto + imagem */}
      <section className="grid grid-cols-2 gap-14 bg-ink px-15 py-20">
        <ImagePlaceholder
          variant="b"
          label="processo artesanal"
          iconSize={40}
          className="min-h-[420px]"
        />
        <div className="flex flex-col justify-center">
          <h2 className="mb-6 font-serif text-[40px] font-light italic leading-tight text-cream">
            Do couro cru à peça final.
          </h2>
          <p className="mb-5 font-sans text-[14px] font-light leading-[1.9] text-taupe-2">
            Selecionamos cada pele com cuidado e acompanhamos todo o processo,
            do corte ao acabamento. Não há automação que substitua o olhar de
            quem entende de couro — e é esse olhar que diferencia cada produto
            que sai daqui.
          </p>
          <p className="font-sans text-[14px] font-light leading-[1.9] text-taupe-2">
            Quando você escolhe a Cia do Couro, escolhe uma peça única, com
            pequenas marcas naturais que contam de onde ela veio.
          </p>
        </div>
      </section>

      {/* Citação */}
      <section className="border-t border-gold/[.07] bg-ink-deep px-15 py-20 text-center">
        <div className="mx-auto mb-12 h-px w-12 bg-gold/45" />
        <p className="mx-auto mb-9 max-w-[820px] font-serif text-[44px] font-light italic leading-[1.2] text-cream">
          &ldquo;Cada peça conta uma história
          <br />
          de artesanato e tradição.&rdquo;
        </p>
        <Link
          href="/comprar"
          className="inline-block bg-gold px-10 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[.16em] text-ink transition-opacity hover:opacity-90"
        >
          Conhecer a coleção
        </Link>
        <div className="mx-auto mt-12 h-px w-12 bg-gold/45" />
      </section>

      <SiteFooter />
    </>
  );
}
