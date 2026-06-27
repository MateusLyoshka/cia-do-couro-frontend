import { ImagePlaceholder } from "./ImagePlaceholder";
import { ImageIcon } from "./icons";

/**
 * Painel lateral de marca usado nas telas de login/registro.
 * `align` espelha o conteúdo (login = esquerda, registro = direita).
 */
export function BrandPanel({
  eyebrow,
  quote,
  align = "left",
}: {
  eyebrow: string;
  quote: React.ReactNode;
  align?: "left" | "right";
}) {
  const right = align === "right";
  return (
    <ImagePlaceholder variant="a" className="!items-stretch !justify-between p-16">
      <div
        className={`font-sans text-[9px] font-medium uppercase tracking-[.25em] text-mocha-3 ${
          right ? "text-right" : ""
        }`}
      >
        {eyebrow}
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-3.5 text-mocha-3">
        <ImageIcon width={48} height={48} />
        <span className="font-sans text-[9px] uppercase tracking-[.16em]">
          foto produto / ambiente
        </span>
      </div>

      <div className={right ? "text-right" : ""}>
        {!right && <div className="mb-5 h-px w-10 bg-gold/45" />}
        <div className="mb-3 font-serif text-[32px] font-light italic leading-[1.15] text-cream">
          {quote}
        </div>
        {right && <div className="mb-3 ml-auto h-px w-10 bg-gold/45" />}
        <div className="font-sans text-[10px] font-normal uppercase tracking-[.18em] text-gold">
          Cia do Couro · Desde 1992
        </div>
      </div>
    </ImagePlaceholder>
  );
}
