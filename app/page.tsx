import { AnnouncementBar } from "./components/AnnouncementBar";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { HeroCarousel } from "./components/HeroCarousel";
import { ImagePlaceholder } from "./components/ImagePlaceholder";
import { BagIcon } from "./components/icons";

const categories = [
  { name: "Carteiras", count: "12 modelos", variant: "a" as const },
  { name: "Bolsas", count: "8 modelos", variant: "b" as const },
  { name: "Cintos", count: "6 modelos", variant: "a" as const },
];

const products = [
  { tag: "Carteiras", name: "Carteira Slim Bicolor", price: "R$ 189,00", variant: "a" as const },
  { tag: "Bolsas", name: "Bolsa Mensageiro Artesanal", price: "R$ 349,00", variant: "b" as const },
  { tag: "Cintos", name: "Cinto Trançado Marrom", price: "R$ 149,00", variant: "a" as const },
  { tag: "Acessórios", name: "Porta-Chaves Gravado", price: "R$ 89,00", variant: "b" as const },
];

function SectionHeading({ title, action }: { title: string; action: string }) {
  return (
    <div className="mb-12 flex items-baseline justify-between">
      <div>
        <h2 className="mb-3 font-serif text-[40px] font-normal leading-none text-cream">
          {title}
        </h2>
        <div className="h-px w-10 bg-gold" />
      </div>
      <button className="font-sans text-[10px] font-medium uppercase tracking-[.15em] text-mocha transition-colors hover:text-gold">
        {action}
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />

      {/* Hero */}
      <section className="grid min-h-[560px] grid-cols-[1.1fr_0.9fr] bg-ink">
        <div className="flex flex-col justify-center px-15 pr-18">
          <div className="mb-7 font-sans text-[10px] font-medium uppercase tracking-[.28em] text-gold">
            Artesanato em couro · Desde 1992
          </div>
          <h1 className="mb-7 font-serif text-[78px] font-light italic leading-none tracking-[-.01em] text-cream">
            Couro que conta
            <br />
            sua história.
          </h1>
          <p className="mb-11 max-w-100 font-sans text-[15px] font-light leading-[1.8] text-taupe-2">
            Carteiras, bolsas e cintos feitos à mão com couros curtidos
            vegetalmente. Cada peça é única — criada para durar anos.
          </p>
          <div className="flex items-center gap-5">
            <button className="bg-gold px-10 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[.16em] text-ink transition-opacity hover:opacity-90">
              Ver Coleção
            </button>
            <button className="font-sans text-[11px] uppercase tracking-[.1em] text-mocha transition-colors hover:text-gold">
              Nossa história →
            </button>
          </div>
        </div>
        <HeroCarousel />
      </section>

      {/* Categorias */}
      <section className="bg-ink-night px-15 py-20">
        <SectionHeading title="Nossas categorias" action="Ver todas →" />
        <div className="grid grid-cols-3 gap-[3px]">
          {categories.map((cat) => (
            <div key={cat.name} className="overflow-hidden">
              <ImagePlaceholder
                variant={cat.variant}
                label={cat.name.toLowerCase()}
                className="h-[300px]"
              />
              <div className="border-t border-gold/10 bg-card px-7 pb-7 pt-5.5">
                <div className="mb-2 font-serif text-[28px] font-medium leading-none text-cream">
                  {cat.name}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[11px] font-light text-mocha">
                    {cat.count}
                  </span>
                  <button className="font-sans text-[10px] font-medium uppercase tracking-[.1em] text-gold">
                    Explorar →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Produtos */}
      <section className="bg-ink px-15 py-20">
        <SectionHeading title="Destaques da coleção" action="Ver todos →" />
        <div className="grid grid-cols-4 gap-7">
          {products.map((p) => (
            <div key={p.name}>
              <ImagePlaceholder
                variant={p.variant}
                label="foto produto"
                iconSize={24}
                className="mb-4.5 h-[300px]"
              />
              <div className="mb-[7px] font-sans text-[9px] uppercase tracking-[.16em] text-gold">
                {p.tag}
              </div>
              <div className="mb-3 font-serif text-[21px] font-medium leading-tight text-cream">
                {p.name}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-sans text-[16px] text-cream">{p.price}</span>
                <button
                  aria-label="Adicionar à sacola"
                  className="flex h-9 w-9 items-center justify-center border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-ink"
                >
                  <BagIcon width={15} height={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Citação da marca */}
      <section className="border-t border-gold/[.07] bg-ink-deep px-15 py-20 text-center">
        <div className="mx-auto mb-12 h-px w-12 bg-gold/45" />
        <p className="mx-auto mb-9 max-w-[820px] font-serif text-[50px] font-light italic leading-[1.15] tracking-[-.01em] text-cream">
          &ldquo;Cada peça conta uma história
          <br />
          de artesanato e tradição.&rdquo;
        </p>
        <button className="font-sans text-[10px] font-medium uppercase tracking-[.22em] text-gold">
          Conheça nossa história →
        </button>
        <div className="mx-auto mt-12 h-px w-12 bg-gold/45" />
      </section>

      <SiteFooter />
    </>
  );
}
