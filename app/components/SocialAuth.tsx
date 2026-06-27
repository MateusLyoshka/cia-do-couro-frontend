import { GoogleIcon, FacebookIcon } from "./icons";

/**
 * Botões de autenticação social (Google e Facebook) usados no modal de
 * login/registro. Ícone centralizado junto ao rótulo da marca.
 */
export function SocialAuth() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button
        type="button"
        className="flex items-center justify-center gap-3 border border-gold/25 py-3.5 font-sans text-[12px] tracking-[.06em] text-taupe-2 transition-colors hover:border-gold/50 hover:text-cream"
      >
        <GoogleIcon width={22} height={22} />
        Google
      </button>
      <button
        type="button"
        className="flex items-center justify-center gap-3 border border-gold/25 py-3.5 font-sans text-[12px] tracking-[.06em] text-taupe-2 transition-colors hover:border-gold/50 hover:text-cream"
      >
        <FacebookIcon width={22} height={22} />
        Facebook
      </button>
    </div>
  );
}
