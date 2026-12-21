export type ProductCategory = 'polpa' | 'sorbet';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  shortSpec: string;
  summary: string;
  description: string;
  image: string;
  packaging: string;
  solids?: string;
  certificationTypes?: string[];
  ingredients?: string;
  weights: string[];
  targetAudience: string;
}

export const COMPANY = {
  brand: 'Bonafruit',
  legalName: 'Bonafruit Ltda',
  slogan: 'O Verdadeiro Sabor da Amazônia',
  cnpj: '23.338.552/0001-00',
  cnae: 'A-0133-4/01',
  address: 'Rodovia PA-420, 16434',
  cityState: 'Inhangapi – PA',
  cep: '68.770-000',
  fullAddress: 'Rodovia PA-420, 16434, Inhangapi – PA, CEP 68.770-000',
  phoneDisplay: '+55 91 98312-1400',
  whatsappNumber: '5591983121400',
  email: 'contato@bonafruit.com.br',
  instagramUrl: 'https://www.instagram.com/bonafruit_oficial/',
  instagramHandle: '@bonafruit_oficial',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Rodovia+PA-420+16434+Inhangapi+PA+68770-000',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Inhangapi+PA+Rodovia+PA-420&output=embed',
  representatives: {
    name: 'GoldenPlan International',
    website: 'https://www.goldenplantrading.com',
    brasil: {
      phone: '+55 41 4141-0043',
      email: 'sales@goldenplantrading.com',
    },
    internacional: {
      phone: '+1 (705) 230-8829',
      email: 'compliance@goldenplantrading.com',
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'polpa-100g',
    slug: 'polpa-100g',
    name: 'Polpa de Açaí 100g',
    category: 'polpa',
    categoryLabel: 'Linha Polpas',
    shortSpec: '8% / 12% / 14% sólidos · Convencional e Orgânico',
    summary:
      'Sachês individuais de 100g ideais para varejo, supermercados e porcionamento padronizado sem desperdício.',
    description:
      'Polpa pura de açaí pasteurizada e congelada em sachês individuais de 100g. Disponível nas concentrações de 8%, 12% e 14% de sólidos totais, nas versões convencional e orgânica certificada.',
    image: '/images/polpa-100g.webp',
    packaging: 'Sachê individual 100g',
    solids: '8%, 12% e 14% de sólidos totais',
    certificationTypes: ['Convencional', 'Orgânico Certificado'],
    weights: ['100g'],
    targetAudience: 'Supermercados, varejo, cafeterias e consumo individual',
  },
  {
    id: 'polpa-1kg',
    slug: 'polpa-1kg',
    name: 'Polpa de Açaí 1kg',
    category: 'polpa',
    categoryLabel: 'Linha Polpas',
    shortSpec: '8% / 12% / 14% sólidos · Convencional e Orgânico',
    summary:
      'Embalagem de 1kg de alta rotatividade para food service, açaiterias, restaurantes e preparo artesanal de cremes.',
    description:
      'Polpa de açaí pasteurizada e congelada em pacote de 1kg com barreira de proteção e rastreabilidade de lote. Formulações de 8%, 12% e 14% de sólidos totais, convencional ou orgânica.',
    image: '/images/polpa-1kg.webp',
    packaging: 'Pacote selado 1kg',
    solids: '8%, 12% e 14% de sólidos totais',
    certificationTypes: ['Convencional', 'Orgânico Certificado'],
    weights: ['1kg'],
    targetAudience: 'Açaiterias, restaurantes, sorveterias e atacarejos',
  },
  {
    id: 'polpa-18kg',
    slug: 'polpa-18kg',
    name: 'Polpa de Açaí 18kg',
    category: 'polpa',
    categoryLabel: 'Linha Polpas',
    shortSpec: '8% / 12% / 14% sólidos · Balde industrial',
    summary:
      'Balde lacrado de 18kg desenvolvido para redes de sorveterias, franquias e operações de médio e grande volume.',
    description:
      'Polpa de açaí pura acondicionada em balde sanitizado de 18kg com tampa de vedação e alça reforçada. Mantém cor intensa, textura uniforme e padrão microbiológico para batimento em escala.',
    image: '/images/polpa-18kg.webp',
    packaging: 'Balde plástico lacrado 18kg',
    solids: '8%, 12% e 14% de sólidos totais',
    certificationTypes: ['Convencional', 'Orgânico Certificado'],
    weights: ['18kg'],
    targetAudience: 'Franquias, sorveterias e distribuidores regionais',
  },
  {
    id: 'polpa-170kg',
    slug: 'polpa-170kg',
    name: 'Polpa de Açaí 170kg',
    category: 'polpa',
    categoryLabel: 'Linha Polpas',
    shortSpec: '8% / 12% / 14% sólidos · Tambor para indústria e exportação',
    summary:
      'Tambor metálico de 170kg com bolsa asséptica/congelada para indústrias de alimentos, bebidas e exportação em container.',
    description:
      'Solução industrial em tambor de 170kg projetada para indústrias de bebidas, sorvetes, suplementos e importadores internacionais. Disponível em 8%, 12% e 14% de sólidos, convencional e orgânico.',
    image: '/images/polpa-170kg.webp',
    packaging: 'Tambor industrial 170kg',
    solids: '8%, 12% e 14% de sólidos totais',
    certificationTypes: ['Convencional', 'Orgânico Certificado'],
    weights: ['170kg'],
    targetAudience: 'Indústrias de alimentos/bebidas e exportação',
  },
  {
    id: 'sorbet-220g-tradicional',
    slug: 'sorbet-220g-tradicional',
    name: 'Sorbet 220g — Tradicional',
    category: 'sorbet',
    categoryLabel: 'Linha Sorbet',
    shortSpec: 'Pronto para consumo · Açaí 12% + granola na tampa',
    summary:
      'O sabor tradicional da Amazônia pronto para consumo, em pote de 220g acompanhado de granola crocante.',
    description:
      'Creme de açaí pronto para consumo elaborado com polpa de 12% de sólidos, textura cremosa e porção de granola na tampa para misturar e saborear.',
    image: '/images/sorbet-220g-tradicional.webp',
    packaging: 'Pote 220g com compartimento de granola',
    solids: 'Açaí com 12% de sólidos',
    ingredients:
      'Água, açaí com 12% de sólidos, açúcar, maltodextrina, emulsificantes (maxcream e emustab), estabilizante (liga aqua 5) e granola.',
    weights: ['220g', '5kg', '10kg'],
    targetAudience: 'Supermercados, conveniências, empórios e varejo',
  },
  {
    id: 'sorbet-220g-banana',
    slug: 'sorbet-220g-banana',
    name: 'Sorbet 220g — Banana',
    category: 'sorbet',
    categoryLabel: 'Linha Sorbet',
    shortSpec: 'Pronto para consumo · Açaí 12% com banana + granola',
    summary:
      'Combinação clássica de açaí amazônico com toque de banana, em pote prático de 220g com granola.',
    description:
      'Sorbet de açaí pronto para consumo com concentrado de banana, equilibrando doçura natural e cremosidade. Acompanha granola para consumo imediato.',
    image: '/images/sorbet-220g-banana.webp',
    packaging: 'Pote 220g com compartimento de granola',
    solids: 'Açaí com 12% de sólidos',
    ingredients:
      'Água, açaí com 12% de sólidos, açúcar, maltodextrina, emulsificantes (maxcream e emustab), estabilizante (liga aqua 5), concentrado de banana e granola.',
    weights: ['220g', '5kg', '10kg'],
    targetAudience: 'Supermercados, conveniências e pontos de venda rápida',
  },
  {
    id: 'sorbet-220g-morango',
    slug: 'sorbet-220g-morango',
    name: 'Sorbet 220g — Morango',
    category: 'sorbet',
    categoryLabel: 'Linha Sorbet',
    shortSpec: 'Pronto para consumo · Açaí 12% com morango + granola',
    summary:
      'Açaí cremoso com nota frutada de morango, pronto para consumo no formato 220g com granola.',
    description:
      'Sorbet pronto para consumo que une o açaí da Amazônia (12% de sólidos) ao concentrado de morango, acompanhado de granola crocante.',
    image: '/images/sorbet-220g-morango.webp',
    packaging: 'Pote 220g com compartimento de granola',
    solids: 'Açaí com 12% de sólidos',
    ingredients:
      'Água, açaí com 12% de sólidos, açúcar, maltodextrina, emulsificantes (maxcream e emustab), estabilizante (liga aqua 5), concentrado de morango e granola.',
    weights: ['220g', '5kg', '10kg'],
    targetAudience: 'Supermercados, conveniências e varejo alimentar',
  },
  {
    id: 'sorbet-220g-guarana',
    slug: 'sorbet-220g-guarana',
    name: 'Sorbet 220g — Guaraná',
    category: 'sorbet',
    categoryLabel: 'Linha Sorbet',
    shortSpec: 'Pronto para consumo · Açaí 12% com guaraná + granola',
    summary:
      'Açaí energizante com concentrado de guaraná, em pote de 220g pronto para consumo com granola.',
    description:
      'Sorbet de açaí com concentrado de guaraná, combinando dois frutos emblemáticos da Amazônia em textura cremosa pronta para servir.',
    image: '/images/sorbet-220g-guarana.webp',
    packaging: 'Pote 220g com compartimento de granola',
    solids: 'Açaí com 12% de sólidos',
    ingredients:
      'Água, açaí com 12% de sólidos, açúcar, maltodextrina, emulsificantes (maxcream e emustab), estabilizante (liga aqua 5), concentrado de guaraná e granola.',
    weights: ['220g', '5kg', '10kg'],
    targetAudience: 'Supermercados, academias, empórios e conveniências',
  },
  {
    id: 'sorbet-5kg-10kg-banana',
    slug: 'sorbet-5kg-10kg-banana',
    name: 'Sorbet 5kg | 10kg — Banana',
    category: 'sorbet',
    categoryLabel: 'Linha Sorbet',
    shortSpec: 'Caixas 5kg e 10kg · Food service e sorveterias',
    summary:
      'Caixas térmicas de 5kg e 10kg com sorbet de açaí com banana pronto para servir em balcão e buffet.',
    description:
      'Apresentação profissional em caixas de 5kg e 10kg para sorveterias, buffets, lanchonetes e franquias que precisam de produto padronizado e pronto para servir.',
    image: '/images/sorbet-caixa-banana.webp',
    packaging: 'Caixas de 5kg e 10kg',
    solids: 'Açaí com 12% de sólidos',
    ingredients:
      'Água, açaí com 12% de sólidos, açúcar, maltodextrina, emulsificantes (maxcream e emustab), estabilizante (liga aqua 5) e concentrado de banana.',
    weights: ['5kg', '10kg'],
    targetAudience: 'Sorveterias, restaurantes, hotéis e food service',
  },
];

export interface ProductionStep {
  step: string;
  title: string;
  summary: string;
  controlPoint: string;
}

export const PRODUCTION_STEPS: ProductionStep[] = [
  {
    step: '01',
    title: 'Colheita',
    summary:
      'Os cachos de açaí são retirados diretamente da palmeira entre 5 e 6 meses após a fecundação das flores, evitando contato com o solo.',
    controlPoint: 'Manejo suspenso sem contato com o chão',
  },
  {
    step: '02',
    title: 'Lavagem',
    summary:
      'Os frutos selecionados passam por lavagem sanitizante controlada para remoção de impurezas de campo antes do beneficiamento.',
    controlPoint: 'Triagem e higienização dos frutos',
  },
  {
    step: '03',
    title: 'Despolpação',
    summary:
      'A polpa é extraída do caroço e batida até atingir a consistência e o teor de sólidos exatos (8%, 12% ou 14%).',
    controlPoint: 'Padronização de sólidos totais',
  },
  {
    step: '04',
    title: 'Pasteurização',
    summary:
      'Tratamento térmico rápido para eliminar microrganismos patogênicos preservando cor, sabor e propriedades antioxidantes.',
    controlPoint: 'Segurança alimentar sem conservantes',
  },
  {
    step: '05',
    title: 'Resfriamento',
    summary:
      'A polpa é resfriada imediatamente e mantida em tanques refrigerados sob controle contínuo de temperatura.',
    controlPoint: 'Cadeia fria ininterrupta',
  },
  {
    step: '06',
    title: 'Envase',
    summary:
      'Envase em sachês de 100g, pacotes de 1kg, potes de 220g, caixas de 5kg/10kg, baldes de 18kg ou tambores de 170kg.',
    controlPoint: 'Embalagens para varejo, food service e exportação',
  },
];

export interface Certification {
  id: string;
  name: string;
  scope: string;
  description: string;
  image: string;
  url: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'organico-brasil',
    name: 'Produto Orgânico Brasil',
    scope: 'Mercado Nacional',
    description:
      'Certificação oficial que atesta cultivo e processamento livres de agrotóxicos e químicos sintéticos.',
    image: '/images/cert-organico-brasil.webp',
    url: 'https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/organicos',
  },
  {
    id: 'ibd',
    name: 'Certificado Orgânico IBD',
    scope: 'Auditoria Orgânica',
    description:
      'Inspeção independente de rastreabilidade agrícola, manejo sustentável e boas práticas na Amazônia.',
    image: '/images/cert-ibd.webp',
    url: 'https://www.ibd.com.br/',
  },
  {
    id: 'usda-organic',
    name: 'USDA Organic',
    scope: 'Estados Unidos',
    description:
      'Conformidade com o padrão orgânico do Departamento de Agricultura dos Estados Unidos.',
    image: '/images/cert-usda-organic.webp',
    url: 'https://www.ams.usda.gov/services/organic-certification',
  },
  {
    id: 'fda',
    name: 'FDA Compliant',
    scope: 'Estados Unidos',
    description:
      'Atendimento aos requisitos regulatórios da U.S. Food & Drug Administration para exportação e distribuição.',
    image: '/images/cert-fda.webp',
    url: 'https://www.fda.gov/food',
  },
  {
    id: 'eu-organic',
    name: 'Certificação Europeia',
    scope: 'União Europeia',
    description:
      'Conformidade com as exigências sanitárias e orgânicas do mercado europeu para produtos naturais.',
    image: '/images/cert-eu-organic.webp',
    url: 'https://agriculture.ec.europa.eu/farming/organic-farming/organic-logo_en',
  },
];

export const NUTRIENTS = [
  {
    title: 'Vitaminas',
    detail: 'Fonte natural de vitaminas A, B1, B2, C, D, E e K.',
  },
  {
    title: 'Sais Minerais',
    detail: 'Cálcio, ferro, fósforo, potássio, magnésio e zinco.',
  },
  {
    title: 'Fibras',
    detail:
      'Rico em fibras solúveis (pectina e gomas) e insolúveis (celulose, hemicelulose e lignina).',
  },
  {
    title: 'Antioxidantes',
    detail: 'Alta concentração de flavonoides e polifenóis naturais.',
  },
] as const;

export const QUOTE_PRODUCT_OPTIONS = [
  'Açaí em Polpa Congelada',
  'Açaí em Pó 100% Puro (RWD / FD)',
  'Açaí Pronto para Consumo (Sorbet)',
  'Fruta em Pó RWD',
  'Outros',
] as const;
