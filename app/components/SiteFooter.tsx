import Link from "next/link";
import { AuthTrigger } from "./AuthTrigger";

const columns = [
  {
    title: "Loja",
    items: [
      { label: "Compras", href: "/comprar" },
      { label: "Minha Conta", auth: "login" as const },
      { label: "Rastrear Pedido", href: "/conta/pedidos" },
    ],
  },
  {
    title: "Empresa",
    items: [
      { label: "Sobre nós", href: "/sobre" },
      { label: "Contato", href: "/contato" },
      { label: "WhatsApp", href: "https://wa.me/5500000000000" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Política de Troca", href: "/politica-de-troca" },
      { label: "Privacidade (LGPD)", href: "/privacidade" },
      { label: "Termos de Uso", href: "/termos" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/[.06] bg-ink-deeper px-15 pb-9 pt-15">
      <div className="mb-12 grid grid-cols-[2fr_1fr_1fr_1fr] gap-12">
        <div>
          <div className="mb-4 font-serif text-[19px] font-semibold uppercase tracking-[.32em] text-cream">
            Cia do Couro
          </div>
          <p className="max-w-60 font-sans text-[12px] font-light leading-[1.9] text-cocoa">
            Artigos de couro feitos à mão. Qualidade e tradição em cada ponto.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <div className="mb-[18px] font-sans text-[9px] font-medium uppercase tracking-[.2em] text-taupe-3">
              {col.title}
            </div>
            <div className="flex flex-col gap-3">
              {col.items.map((item) =>
                "auth" in item ? (
                  <AuthTrigger
                    key={item.label}
                    view={item.auth}
                    className="text-left font-sans text-[12px] font-light text-cocoa transition-colors hover:text-taupe-2"
                  >
                    {item.label}
                  </AuthTrigger>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="font-sans text-[12px] font-light text-cocoa transition-colors hover:text-taupe-2"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/[.03] pt-6 text-center">
        <p className="font-sans text-[11px] font-light text-cocoa-2">
          © 2025 Cia do Couro · CNPJ 00.000.000/0001-00 · Todos os direitos
          reservados
        </p>
      </div>
    </footer>
  );
}
