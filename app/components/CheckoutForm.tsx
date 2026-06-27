"use client";

import { useState } from "react";

const fieldClass =
  "block w-full box-border border-0 border-b border-gold/20 bg-transparent py-2.5 font-sans text-[14px] font-light text-cream";

const labelClass =
  "mb-2.5 font-sans text-[9px] font-medium uppercase tracking-[.2em] text-gold";

type ShippingOption = {
  id: string;
  carrier: string;
  eta: string;
  price: string;
};

// Opções mock — virão da API do Melhor Envio pelo CEP.
const shippingOptions: ShippingOption[] = [
  { id: "pac", carrier: "Correios PAC", eta: "5 a 8 dias úteis", price: "R$ 24,90" },
  { id: "sedex", carrier: "Correios Sedex", eta: "2 a 3 dias úteis", price: "R$ 39,90" },
  { id: "jadlog", carrier: "Jadlog", eta: "3 a 5 dias úteis", price: "R$ 29,90" },
];

export function CheckoutForm() {
  const [cepCalculated, setCepCalculated] = useState(false);
  const [shipping, setShipping] = useState<string | null>(null);
  const [payment, setPayment] = useState<"pix" | "credito" | "debito">("pix");

  return (
    <form className="flex flex-col gap-12">
      {/* Entrega */}
      <section>
        <h2 className="mb-6 font-serif text-[28px] font-normal text-cream">
          <span className="mr-3 text-gold">1.</span>Entrega
        </h2>

        <div className="mb-6 grid grid-cols-[1fr_auto] items-end gap-4">
          <div>
            <div className={labelClass}>CEP</div>
            <input
              placeholder="00000-000"
              className={fieldClass}
              onChange={(e) => setCepCalculated(e.target.value.length >= 8)}
            />
          </div>
          <button
            type="button"
            onClick={() => setCepCalculated(true)}
            className="border border-gold/30 px-6 py-2.5 font-sans text-[11px] uppercase tracking-[.12em] text-taupe-2 transition-colors hover:border-gold/60 hover:text-cream"
          >
            Calcular
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className={labelClass}>Endereço</div>
            <input placeholder="Rua, avenida..." className={fieldClass} />
          </div>
          <div>
            <div className={labelClass}>Número</div>
            <input placeholder="123" className={fieldClass} />
          </div>
          <div>
            <div className={labelClass}>Bairro</div>
            <input placeholder="Seu bairro" className={fieldClass} />
          </div>
          <div>
            <div className={labelClass}>Complemento</div>
            <input placeholder="Apto, bloco (opcional)" className={fieldClass} />
          </div>
          <div>
            <div className={labelClass}>Cidade</div>
            <input placeholder="Cidade" className={fieldClass} />
          </div>
          <div>
            <div className={labelClass}>Estado</div>
            <input placeholder="UF" className={fieldClass} />
          </div>
        </div>
      </section>

      {/* Frete */}
      <section>
        <h2 className="mb-6 font-serif text-[28px] font-normal text-cream">
          <span className="mr-3 text-gold">2.</span>Frete
        </h2>

        {!cepCalculated ? (
          <p className="font-sans text-[13px] font-light text-mocha">
            Informe seu CEP acima para ver as opções de entrega (Melhor Envio).
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {shippingOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-center justify-between border px-5 py-4 transition-colors ${
                  shipping === opt.id
                    ? "border-gold bg-gold/[.06]"
                    : "border-gold/15 hover:border-gold/40"
                }`}
              >
                <div className="flex items-center gap-4">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shipping === opt.id}
                    onChange={() => setShipping(opt.id)}
                    className="h-[15px] w-[15px] appearance-none rounded-full border border-gold/40 checked:border-gold checked:bg-gold"
                  />
                  <div>
                    <div className="font-sans text-[13px] text-cream">
                      {opt.carrier}
                    </div>
                    <div className="font-sans text-[11px] font-light text-mocha">
                      {opt.eta}
                    </div>
                  </div>
                </div>
                <span className="font-sans text-[14px] text-cream">
                  {opt.price}
                </span>
              </label>
            ))}
          </div>
        )}
      </section>

      {/* Pagamento */}
      <section>
        <h2 className="mb-6 font-serif text-[28px] font-normal text-cream">
          <span className="mr-3 text-gold">3.</span>Pagamento
        </h2>

        <div className="mb-7 flex gap-3">
          {([
            { id: "pix", label: "Pix" },
            { id: "credito", label: "Crédito" },
            { id: "debito", label: "Débito" },
          ] as const).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setPayment(m.id)}
              className={`flex-1 border px-5 py-3.5 font-sans text-[12px] uppercase tracking-[.1em] transition-colors ${
                payment === m.id
                  ? "border-gold bg-gold/10 text-cream"
                  : "border-gold/20 text-taupe-2 hover:border-gold/50 hover:text-cream"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {payment === "pix" ? (
          <div className="border border-gold/[.08] bg-card p-6">
            <p className="font-sans text-[13px] font-light leading-[1.8] text-taupe-2">
              Ao confirmar o pedido, geramos um QR Code Pix para pagamento
              imediato. O pedido é liberado assim que o pagamento é confirmado.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2">
              <div className={labelClass}>Número do cartão</div>
              <input placeholder="0000 0000 0000 0000" className={fieldClass} />
            </div>
            <div className="col-span-2">
              <div className={labelClass}>Nome impresso no cartão</div>
              <input placeholder="Como está no cartão" className={fieldClass} />
            </div>
            <div>
              <div className={labelClass}>Validade</div>
              <input placeholder="MM/AA" className={fieldClass} />
            </div>
            <div>
              <div className={labelClass}>CVV</div>
              <input placeholder="000" className={fieldClass} />
            </div>
            {payment === "credito" && (
              <div className="col-span-2">
                <div className={labelClass}>Parcelas</div>
                <select className={`${fieldClass} cursor-pointer`}>
                  <option>1x sem juros</option>
                  <option>2x sem juros</option>
                  <option>3x sem juros</option>
                  <option>6x sem juros</option>
                  <option>12x sem juros</option>
                </select>
              </div>
            )}
          </div>
        )}
      </section>

      <button
        type="submit"
        className="bg-gold py-[17px] text-center font-sans text-[11px] font-medium uppercase tracking-[.18em] text-ink transition-opacity hover:opacity-90"
      >
        Confirmar pedido
      </button>
    </form>
  );
}
