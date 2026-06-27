"use client";

import { useAuthModal } from "./AuthModal";

type AuthView = "login" | "register" | "forgot";

/**
 * Botão cliente que abre o modal de autenticação. Usado no header (ícone de
 * conta) e no footer ("Minha Conta"), mantendo esses componentes server-side.
 */
export function AuthTrigger({
  view = "login",
  className,
  ariaLabel,
  children,
}: {
  view?: AuthView;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const { open } = useAuthModal();
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => open(view)}
      className={className}
    >
      {children}
    </button>
  );
}
