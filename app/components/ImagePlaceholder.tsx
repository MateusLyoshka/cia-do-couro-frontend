import { ImageIcon } from "./icons";

type Variant = "a" | "b";

const hatches: Record<Variant, string> = {
  a: "repeating-linear-gradient(-45deg, var(--color-hatch-a) 0, var(--color-hatch-a) 2px, var(--color-hatch-b) 2px, var(--color-hatch-b) 16px)",
  b: "repeating-linear-gradient(-45deg, var(--color-hatch-c) 0, var(--color-hatch-c) 2px, var(--color-hatch-d) 2px, var(--color-hatch-d) 16px)",
};

/**
 * Placeholder hachurado para fotos de produto/ambiente, no estilo dos mockups.
 * Troque por <Image> quando as fotos reais estiverem disponíveis.
 */
export function ImagePlaceholder({
  label,
  variant = "a",
  iconSize = 28,
  className = "",
  children,
}: {
  label?: string;
  variant?: Variant;
  iconSize?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2.5 text-mocha-3 ${className}`}
      style={{ background: hatches[variant] }}
    >
      {children ?? (
        <>
          <ImageIcon width={iconSize} height={iconSize} />
          {label && (
            <span className="font-sans text-[9px] uppercase tracking-[.16em]">
              {label}
            </span>
          )}
        </>
      )}
    </div>
  );
}
