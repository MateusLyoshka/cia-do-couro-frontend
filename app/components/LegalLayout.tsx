import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

/** Layout compartilhado das páginas legais (troca, privacidade, termos). */
export function LegalLayout({
  title,
  updatedAt,
  intro,
  sections,
}: {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <SiteHeader />

      <section className="border-b border-gold/[.07] bg-ink-night px-15 py-16">
        <div className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[.28em] text-gold">
          Documentos
        </div>
        <h1 className="mb-4 font-serif text-[52px] font-light italic leading-none text-cream">
          {title}
        </h1>
        <p className="font-sans text-[11px] font-light uppercase tracking-[.12em] text-mocha">
          Última atualização: {updatedAt}
        </p>
      </section>

      <article className="mx-auto max-w-[760px] bg-ink px-15 py-16">
        <p className="mb-12 font-sans text-[15px] font-light leading-[1.9] text-taupe-2">
          {intro}
        </p>

        <div className="flex flex-col gap-10">
          {sections.map((s, i) => (
            <section key={s.heading}>
              <h2 className="mb-4 font-serif text-[26px] font-medium text-cream">
                <span className="mr-3 font-sans text-[15px] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              <div className="flex flex-col gap-3">
                {s.paragraphs.map((p, j) => (
                  <p
                    key={j}
                    className="font-sans text-[14px] font-light leading-[1.9] text-taupe-2"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-14 border-t border-gold/[.07] pt-8 font-sans text-[12px] font-light leading-[1.8] text-cocoa">
          Cia do Couro · CNPJ 00.000.000/0001-00. Em caso de dúvida sobre este
          documento, fale com nosso atendimento pela página de Contato.
        </p>
      </article>

      <SiteFooter />
    </>
  );
}
