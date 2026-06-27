import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { AuthField } from "../components/AuthField";

export const metadata: Metadata = {
  title: "Contato — Cia do Couro",
  description: "Fale com a Cia do Couro: WhatsApp, e-mail e redes sociais.",
};

const channels = [
  { label: "WhatsApp", value: "(00) 90000-0000", href: "https://wa.me/5500000000000" },
  { label: "E-mail", value: "contato@ciadocouro.com.br", href: "mailto:contato@ciadocouro.com.br" },
  { label: "Instagram", value: "@ciadocouro", href: "https://instagram.com/ciadocouro" },
  { label: "Atendimento", value: "Seg a Sex · 9h às 18h", href: null },
];

export default function ContatoPage() {
  return (
    <>
      <SiteHeader active="/contato" />

      <section className="border-b border-gold/[.07] bg-ink-night px-15 py-16">
        <div className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[.28em] text-gold">
          Fale com a gente
        </div>
        <h1 className="mb-4 font-serif text-[56px] font-light italic leading-none text-cream">
          Contato
        </h1>
        <p className="max-w-[520px] font-sans text-[14px] font-light leading-[1.8] text-taupe-2">
          Dúvidas sobre um produto, seu pedido ou cuidados com o couro? Estamos
          por perto — escolha o canal que preferir.
        </p>
      </section>

      <section className="grid grid-cols-[1fr_1.1fr] gap-16 bg-ink px-15 py-16">
        {/* Canais */}
        <div>
          <h2 className="mb-8 font-serif text-[28px] font-normal text-cream">
            Canais diretos
          </h2>
          <div className="flex flex-col">
            {channels.map((c) => (
              <div
                key={c.label}
                className="flex items-center justify-between border-b border-gold/[.07] py-5"
              >
                <span className="font-sans text-[9px] uppercase tracking-[.2em] text-gold">
                  {c.label}
                </span>
                {c.href ? (
                  <a
                    href={c.href}
                    className="font-sans text-[15px] font-light text-cream transition-colors hover:text-gold"
                  >
                    {c.value}
                  </a>
                ) : (
                  <span className="font-sans text-[15px] font-light text-taupe-2">
                    {c.value}
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-8 font-sans text-[12px] font-light leading-[1.8] text-cocoa">
            Cia do Couro · CNPJ 00.000.000/0001-00
          </p>
        </div>

        {/* Formulário */}
        <div className="border border-gold/[.08] bg-card p-10">
          <h2 className="mb-7 font-serif text-[28px] font-normal text-cream">
            Envie uma mensagem
          </h2>
          <form className="flex flex-col">
            <div className="mb-6 grid grid-cols-2 gap-6">
              <AuthField label="Nome" placeholder="Seu nome" />
              <AuthField label="E-mail" type="email" placeholder="seu@email.com" />
            </div>
            <div className="mb-6">
              <AuthField label="Assunto" placeholder="Sobre o que é?" />
            </div>
            <div className="mb-8">
              <div className="mb-2.5 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
                Mensagem
              </div>
              <textarea
                rows={5}
                placeholder="Como podemos ajudar?"
                className="block w-full box-border resize-none border border-gold/20 bg-transparent p-3 font-sans text-[14px] font-light text-cream"
              />
            </div>
            <button
              type="submit"
              className="bg-gold py-[15px] text-center font-sans text-[11px] font-medium uppercase tracking-[.18em] text-ink transition-opacity hover:opacity-90"
            >
              Enviar mensagem
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
