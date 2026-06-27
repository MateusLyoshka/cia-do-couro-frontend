import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "../components/LegalLayout";

export const metadata: Metadata = {
  title: "Termos de Uso — Cia do Couro",
  description: "Condições de uso da loja virtual da Cia do Couro.",
};

const sections: LegalSection[] = [
  {
    heading: "Sobre a loja",
    paragraphs: [
      "Esta loja virtual é operada pela Cia do Couro, inscrita no CNPJ 00.000.000/0001-00. Ao navegar e comprar, você concorda com estes Termos de Uso.",
    ],
  },
  {
    heading: "Conta do cliente",
    paragraphs: [
      "Para finalizar uma compra é necessário criar uma conta com dados verdadeiros e atualizados. Você é responsável por manter a confidencialidade da sua senha.",
      "Comunique-nos imediatamente qualquer uso não autorizado da sua conta.",
    ],
  },
  {
    heading: "Produtos, preços e disponibilidade",
    paragraphs: [
      "As fotos são ilustrativas. Por se tratar de couro natural e artesanal, podem existir pequenas variações de cor, textura e marcas, que não caracterizam defeito.",
      "Preços e disponibilidade podem mudar sem aviso prévio. O valor válido é o exibido no momento da finalização do pedido, confirmado pelo nosso servidor.",
    ],
  },
  {
    heading: "Pagamento e pedidos",
    paragraphs: [
      "Aceitamos Pix e cartão (crédito e débito), processados por intermediador de pagamento. O pedido é confirmado após a aprovação do pagamento.",
      "Podemos cancelar pedidos em caso de suspeita de fraude, erro de preço evidente ou indisponibilidade do produto, com devolução integral de eventuais valores pagos.",
    ],
  },
  {
    heading: "Entrega e trocas",
    paragraphs: [
      "Os prazos e custos de frete são calculados pelo CEP no checkout (Melhor Envio). Trocas e devoluções seguem a nossa Política de Troca e Devolução.",
    ],
  },
  {
    heading: "Propriedade intelectual",
    paragraphs: [
      "Marca, textos, imagens e identidade visual são de propriedade da Cia do Couro e não podem ser reproduzidos sem autorização.",
    ],
  },
];

export default function TermosPage() {
  return (
    <LegalLayout
      title="Termos de Uso"
      updatedAt="23 de junho de 2026"
      intro="Estes Termos de Uso definem as condições para navegar e comprar na loja virtual da Cia do Couro. Recomendamos a leitura antes de finalizar seu pedido."
      sections={sections}
    />
  );
}
