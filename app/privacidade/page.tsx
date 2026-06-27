import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "../components/LegalLayout";

export const metadata: Metadata = {
  title: "Política de Privacidade — Cia do Couro",
  description: "Como a Cia do Couro coleta, usa e protege seus dados (LGPD).",
};

const sections: LegalSection[] = [
  {
    heading: "Dados que coletamos",
    paragraphs: [
      "Coletamos os dados que você nos fornece ao criar uma conta e comprar: nome, CPF, e-mail, telefone e endereço de entrega.",
      "Também registramos dados da navegação e dos pedidos para processar compras, calcular frete e melhorar sua experiência.",
    ],
  },
  {
    heading: "Como usamos seus dados",
    paragraphs: [
      "Usamos seus dados para processar pedidos, emitir nota fiscal, calcular e contratar o frete (Melhor Envio), intermediar o pagamento e comunicar o status da compra.",
      "Não vendemos seus dados. Compartilhamos apenas o necessário com parceiros de pagamento e logística para concluir sua compra.",
    ],
  },
  {
    heading: "Base legal e finalidade (LGPD)",
    paragraphs: [
      "O tratamento dos seus dados segue a Lei Geral de Proteção de Dados (Lei 13.709/2018), com base na execução do contrato de compra, no cumprimento de obrigações legais e fiscais e no seu consentimento, quando aplicável.",
    ],
  },
  {
    heading: "Seus direitos",
    paragraphs: [
      "Você pode solicitar acesso, correção, portabilidade ou exclusão dos seus dados, além de revogar consentimentos, a qualquer momento.",
      "Para exercer seus direitos, fale com nosso encarregado de dados pela página de Contato. Responderemos dentro dos prazos previstos na LGPD.",
    ],
  },
  {
    heading: "Cookies e segurança",
    paragraphs: [
      "Utilizamos cookies essenciais para o funcionamento da loja (como manter sua sessão e o carrinho) e cookies de melhoria de experiência.",
      "Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, perda ou vazamento.",
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <LegalLayout
      title="Política de Privacidade"
      updatedAt="23 de junho de 2026"
      intro="A sua privacidade é importante para nós. Esta política explica quais dados a Cia do Couro coleta, como os utilizamos e quais são os seus direitos sob a LGPD."
      sections={sections}
    />
  );
}
