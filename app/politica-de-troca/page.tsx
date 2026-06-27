import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "../components/LegalLayout";

export const metadata: Metadata = {
  title: "Política de Troca e Devolução — Cia do Couro",
  description:
    "Regras de troca, devolução e direito de arrependimento da Cia do Couro.",
};

const sections: LegalSection[] = [
  {
    heading: "Direito de arrependimento (7 dias)",
    paragraphs: [
      "Conforme o artigo 49 do Código de Defesa do Consumidor, você pode desistir da compra em até 7 dias corridos a contar do recebimento do produto, sem necessidade de justificativa.",
      "Nesse caso, o valor pago é devolvido integralmente, incluindo o frete. O produto deve retornar sem sinais de uso, com etiquetas e embalagem originais.",
    ],
  },
  {
    heading: "Trocas por tamanho ou cor",
    paragraphs: [
      "Trocas por preferência (tamanho ou cor) podem ser solicitadas em até 30 dias após o recebimento, desde que o produto esteja sem uso e em perfeitas condições.",
      "A primeira troca por preferência tem o frete de envio por nossa conta. Trocas adicionais do mesmo pedido podem ter custo de frete.",
    ],
  },
  {
    heading: "Produtos com defeito",
    paragraphs: [
      "Se o produto apresentar defeito de fabricação, entre em contato em até 90 dias (garantia legal para bens não duráveis e duráveis aplicável). Avaliaremos o caso e providenciaremos reparo, troca ou devolução do valor.",
      "Pequenas variações de tom, textura e marcas naturais do couro não são consideradas defeito — fazem parte da característica do material artesanal.",
    ],
  },
  {
    heading: "Como solicitar",
    paragraphs: [
      "Acesse Meus Pedidos ou fale com nosso atendimento pela página de Contato informando o número do pedido. Enviaremos as instruções e o código de postagem.",
      "Após recebermos e conferirmos o produto, o reembolso é processado em até 7 dias úteis pelo mesmo meio de pagamento (Pix ou estorno no cartão).",
    ],
  },
];

export default function PoliticaDeTrocaPage() {
  return (
    <LegalLayout
      title="Política de Troca e Devolução"
      updatedAt="23 de junho de 2026"
      intro="Queremos que você fique satisfeito com sua peça de couro. Esta política descreve como funcionam trocas, devoluções e o direito de arrependimento na Cia do Couro."
      sections={sections}
    />
  );
}
