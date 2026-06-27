import { EyeIcon } from "./icons";

const inputClass =
  "block w-full box-border border-0 border-b border-gold/20 bg-transparent py-2.5 font-sans text-[14px] font-light text-cream";

export function AuthField({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <div className="mb-2.5 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
        {label}
      </div>
      <input type={type} placeholder={placeholder} className={inputClass} />
    </div>
  );
}

export function PasswordField({
  label,
  placeholder = "••••••••",
}: {
  label: string;
  placeholder?: string;
}) {
  return (
    <div>
      <div className="mb-2.5 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold">
        {label}
      </div>
      <div className="relative">
        <input
          type="password"
          placeholder={placeholder}
          className={`${inputClass} pr-8`}
        />
        <button
          type="button"
          aria-label="Mostrar senha"
          className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-mocha-2 transition-colors hover:text-gold"
        >
          <EyeIcon width={15} height={15} />
        </button>
      </div>
    </div>
  );
}
