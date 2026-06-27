"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AuthField, PasswordField } from "./AuthField";
import { SocialAuth } from "./SocialAuth";
import { InfoIcon } from "./icons";

type AuthView = "login" | "register" | "forgot";

type AuthModalContextValue = {
  open: (view?: AuthView) => void;
  close: () => void;
};

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error("useAuthModal deve ser usado dentro de <AuthModalProvider>");
  }
  return ctx;
}

/**
 * Provider global do modal de autenticação. Envolve a aplicação no layout e
 * disponibiliza `open(view)` / `close()` para qualquer componente cliente.
 */
export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<AuthView | null>(null);

  const open = useCallback((v: AuthView = "login") => setView(v), []);
  const close = useCallback(() => setView(null), []);

  // ESC fecha o modal; trava o scroll do fundo enquanto aberto.
  useEffect(() => {
    if (!view) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [view, close]);

  return (
    <AuthModalContext.Provider value={{ open, close }}>
      {children}
      {view && <AuthModal view={view} setView={setView} close={close} />}
    </AuthModalContext.Provider>
  );
}

function AuthModal({
  view,
  setView,
  close,
}: {
  view: AuthView;
  setView: (v: AuthView) => void;
  close: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Fundo escurecido */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={close}
        aria-hidden
      />

      {/* Card central */}
      <div className="relative z-10 w-full max-w-[420px] border border-gold/15 bg-ink p-10 shadow-2xl">
        <button
          onClick={close}
          aria-label="Fechar"
          className="absolute right-5 top-5 text-mocha-2 transition-colors hover:text-cream"
        >
          <CloseIcon />
        </button>

        {view === "login" && <LoginView setView={setView} />}
        {view === "register" && <RegisterView setView={setView} />}
        {view === "forgot" && <ForgotView setView={setView} />}
      </div>
    </div>
  );
}

function ModalHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 text-center">
      <div className="mb-4 font-serif text-[15px] font-semibold uppercase tracking-[.32em] text-cream">
        Cia do Couro
      </div>
      <h2 className="mb-2 font-serif text-[34px] font-normal leading-none text-cream">
        {title}
      </h2>
      <p className="font-sans text-[12px] font-light text-mocha">{subtitle}</p>
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="my-6 flex items-center gap-4">
      <div className="h-px flex-1 bg-gold/10" />
      <span className="font-sans text-[10px] tracking-[.1em] text-cocoa">
        {label}
      </span>
      <div className="h-px flex-1 bg-gold/10" />
    </div>
  );
}

function LoginView({ setView }: { setView: (v: AuthView) => void }) {
  return (
    <>
      <ModalHeader title="Entrar" subtitle="Bem-vindo de volta à Cia do Couro." />

      <form className="flex flex-col">
        <div className="mb-6">
          <AuthField label="E-mail" type="email" placeholder="seu@email.com" />
        </div>
        <div className="mb-3">
          <PasswordField label="Senha" />
        </div>
        <div className="mb-7 text-right">
          <button
            type="button"
            onClick={() => setView("forgot")}
            className="font-sans text-[11px] font-light text-mocha transition-colors hover:text-gold"
          >
            Esqueci minha senha
          </button>
        </div>
        <button
          type="submit"
          className="bg-gold py-[14px] text-center font-sans text-[11px] font-medium uppercase tracking-[.18em] text-ink transition-opacity hover:opacity-90"
        >
          Entrar
        </button>
      </form>

      <Divider label="ou continue com" />
      <SocialAuth />

      <p className="mt-8 text-center font-sans text-[12px] font-light text-mocha-2">
        Não tem conta?{" "}
        <button
          onClick={() => setView("register")}
          className="text-gold"
        >
          Criar conta →
        </button>
      </p>
    </>
  );
}

function RegisterView({ setView }: { setView: (v: AuthView) => void }) {
  return (
    <>
      <ModalHeader title="Criar conta" subtitle="Preencha seus dados para começar." />

      <form className="flex flex-col">
        <div className="mb-5">
          <AuthField label="Nome completo" placeholder="Seu nome" />
        </div>
        <div className="mb-5">
          <AuthField label="E-mail" type="email" placeholder="seu@email.com" />
        </div>
        <div className="mb-5 grid grid-cols-2 gap-5">
          <PasswordField label="Senha" />
          <PasswordField label="Confirmar" />
        </div>

        <label className="mb-6 flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 h-[15px] w-[15px] shrink-0 appearance-none border border-gold/30 bg-ink-deep accent-gold checked:bg-gold"
          />
          <span className="font-sans text-[11px] font-light leading-[1.6] text-mocha">
            Li e aceito os Termos de Uso e a Política de Privacidade.
          </span>
        </label>

        <button
          type="submit"
          className="bg-gold py-[14px] text-center font-sans text-[11px] font-medium uppercase tracking-[.18em] text-ink transition-opacity hover:opacity-90"
        >
          Criar conta
        </button>
      </form>

      <Divider label="ou cadastre com" />
      <SocialAuth />

      <p className="mt-8 text-center font-sans text-[12px] font-light text-mocha-2">
        Já tem conta?{" "}
        <button onClick={() => setView("login")} className="text-gold">
          Entrar →
        </button>
      </p>
    </>
  );
}

function ForgotView({ setView }: { setView: (v: AuthView) => void }) {
  return (
    <>
      <ModalHeader
        title="Recuperar senha"
        subtitle="Enviaremos um link para você criar uma nova senha."
      />

      <form className="flex flex-col">
        <div className="mb-7">
          <AuthField label="E-mail" type="email" placeholder="seu@email.com" />
        </div>
        <button
          type="submit"
          className="bg-gold py-[14px] text-center font-sans text-[11px] font-medium uppercase tracking-[.18em] text-ink transition-opacity hover:opacity-90"
        >
          Enviar link de recuperação
        </button>
      </form>

      <div className="mt-7 flex items-start gap-2.5">
        <InfoIcon width={13} height={13} className="mt-px shrink-0 text-mocha-3" />
        <span className="font-sans text-[11px] font-light leading-[1.6] text-cocoa">
          Verifique também a caixa de spam. O link expira em 1 hora.
        </span>
      </div>

      <p className="mt-7 text-center font-sans text-[12px] font-light text-mocha-2">
        Lembrou a senha?{" "}
        <button onClick={() => setView("login")} className="text-gold">
          Entrar →
        </button>
      </p>
    </>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}
