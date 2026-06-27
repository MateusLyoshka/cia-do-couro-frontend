// Dados mock do catálogo. Substituir pela API (NestJS) quando o backend existir.
// Modelo "produto + variações" (cor/tamanho), conforme requisitos.

export type Variant = "a" | "b";

export type Category = {
  slug: string;
  name: string;
  count: string;
  variant: Variant;
};

export type ProductOption = {
  label: string; // ex.: "Caramelo", "P"
  available: boolean;
};

export type ProductVariations = {
  /** Nome do eixo de variação exibido, ex.: "Cor" e/ou "Tamanho". */
  colors?: ProductOption[];
  sizes?: ProductOption[];
};

export type Product = {
  slug: string;
  name: string;
  category: string; // slug da categoria
  categoryLabel: string; // rótulo exibido
  price: number; // em reais
  priceLabel: string;
  description: string;
  variant: Variant; // estilo do placeholder de imagem
  variations: ProductVariations;
  inStock: boolean;
};

export const categories: Category[] = [
  { slug: "carteiras", name: "Carteiras", count: "12 modelos", variant: "a" },
  { slug: "bolsas", name: "Bolsas", count: "8 modelos", variant: "b" },
  { slug: "cintos", name: "Cintos", count: "6 modelos", variant: "a" },
  { slug: "acessorios", name: "Acessórios", count: "9 modelos", variant: "b" },
];

function brl(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

const raw: Omit<Product, "priceLabel">[] = [
  {
    slug: "carteira-slim-bicolor",
    name: "Carteira Slim Bicolor",
    category: "carteiras",
    categoryLabel: "Carteiras",
    price: 189,
    description:
      "Carteira slim em couro curtido vegetalmente, com acabamento bicolor e costura à mão. Compacta, leve e feita para durar anos com o uso.",
    variant: "a",
    variations: {
      colors: [
        { label: "Caramelo", available: true },
        { label: "Café", available: true },
        { label: "Preto", available: false },
      ],
    },
    inStock: true,
  },
  {
    slug: "bolsa-mensageiro-artesanal",
    name: "Bolsa Mensageiro Artesanal",
    category: "bolsas",
    categoryLabel: "Bolsas",
    price: 349,
    description:
      "Bolsa mensageiro espaçosa, com alça ajustável e fecho em fivela maciça. Couro encorpado que ganha personalidade a cada dia de uso.",
    variant: "b",
    variations: {
      colors: [
        { label: "Caramelo", available: true },
        { label: "Café", available: true },
      ],
      sizes: [
        { label: "Média", available: true },
        { label: "Grande", available: true },
      ],
    },
    inStock: true,
  },
  {
    slug: "cinto-trancado-marrom",
    name: "Cinto Trançado Marrom",
    category: "cintos",
    categoryLabel: "Cintos",
    price: 149,
    description:
      "Cinto trançado à mão em couro legítimo, com fivela de metal envelhecido. Flexível e resistente, combina com produções casuais e formais.",
    variant: "a",
    variations: {
      sizes: [
        { label: "P", available: true },
        { label: "M", available: true },
        { label: "G", available: true },
        { label: "GG", available: false },
      ],
    },
    inStock: true,
  },
  {
    slug: "porta-chaves-gravado",
    name: "Porta-Chaves Gravado",
    category: "acessorios",
    categoryLabel: "Acessórios",
    price: 89,
    description:
      "Porta-chaves em couro com possibilidade de gravação. Pequeno presente que carrega o capricho do feito à mão.",
    variant: "b",
    variations: {
      colors: [
        { label: "Caramelo", available: true },
        { label: "Preto", available: true },
      ],
    },
    inStock: true,
  },
  {
    slug: "carteira-porta-cartoes",
    name: "Carteira Porta-Cartões",
    category: "carteiras",
    categoryLabel: "Carteiras",
    price: 119,
    description:
      "Porta-cartões minimalista, ideal para quem prefere levar o essencial. Couro fino e flexível com divisórias reforçadas.",
    variant: "b",
    variations: {
      colors: [
        { label: "Caramelo", available: true },
        { label: "Café", available: true },
        { label: "Preto", available: true },
      ],
    },
    inStock: true,
  },
  {
    slug: "bolsa-tote-couro",
    name: "Bolsa Tote de Couro",
    category: "bolsas",
    categoryLabel: "Bolsas",
    price: 429,
    description:
      "Bolsa tote ampla e estruturada, perfeita para o dia a dia. Alças reforçadas e forro interno em algodão.",
    variant: "a",
    variations: {
      colors: [
        { label: "Caramelo", available: true },
        { label: "Café", available: false },
      ],
    },
    inStock: true,
  },
  {
    slug: "cinto-classico-liso",
    name: "Cinto Clássico Liso",
    category: "cintos",
    categoryLabel: "Cintos",
    price: 129,
    description:
      "Cinto liso de linhas limpas, com fivela discreta. Um básico atemporal em couro de primeira.",
    variant: "b",
    variations: {
      sizes: [
        { label: "P", available: true },
        { label: "M", available: true },
        { label: "G", available: true },
      ],
    },
    inStock: true,
  },
  {
    slug: "necessaire-couro",
    name: "Necessaire de Couro",
    category: "acessorios",
    categoryLabel: "Acessórios",
    price: 159,
    description:
      "Necessaire versátil com zíper de qualidade, para viagem ou organização do dia a dia. Couro macio e resistente.",
    variant: "a",
    variations: {
      colors: [
        { label: "Caramelo", available: true },
        { label: "Café", available: true },
      ],
    },
    inStock: false,
  },
];

export const products: Product[] = raw.map((p) => ({
  ...p,
  priceLabel: brl(p.price),
}));

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug);
}

export { brl };
