export type Category = 'facial' | 'corporal' | 'pacotes';

export interface Procedure {
  id: string;
  category: 'facial' | 'corporal';
  title: string;
  description: string;
  duration: string;
  highlight: string;
  accent: 'sage' | 'nude';
  iconName: 'sparkles' | 'sun' | 'droplets' | 'flower' | 'waves' | 'activity' | 'leaf';
}

export interface PriceItem {
  id: string;
  title: string;
  description: string;
  priceDisplay: string;
  originalPrice?: string;
  priceValue: number;
  badge?: string;
  badgeAccent?: 'sage' | 'nude';
  categories: Category[];
  selectLabel: string;
}

export const WHATSAPP_NUMBER = '5511998765432';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PROCEDURES: Procedure[] = [
  {
    id: 'limpeza-pele',
    category: 'facial',
    title: 'Limpeza de Pele Profunda',
    description:
      'Higienização completa, emoliência suave, extração cuidadosa de comedões, alta frequência bactericida e máscara calmante personalizada.',
    duration: '75 min',
    highlight: 'Pele renovada',
    accent: 'sage',
    iconName: 'sparkles',
  },
  {
    id: 'peeling-quimico',
    category: 'facial',
    title: 'Peeling Químico Suave',
    description:
      'Renovação celular controlada com ácidos seguros (mandélico ou glicólico) para uniformizar o tom, suavizar manchas leves e devolver viço.',
    duration: '45 min',
    highlight: 'Luminosidade',
    accent: 'nude',
    iconName: 'sun',
  },
  {
    id: 'hidragloss',
    category: 'facial',
    title: 'Hidragloss & Revitalização',
    description:
      'Hidratação labial intensa com ácido hialurônico e vitaminas, devolvendo maciez, contorno natural e aspecto saudável sem preenchimento.',
    duration: '40 min',
    highlight: 'Hidratação labial',
    accent: 'sage',
    iconName: 'droplets',
  },
  {
    id: 'microagulhamento',
    category: 'facial',
    title: 'Microagulhamento Leve',
    description:
      'Estímulo natural de colágeno associado a ativos estéreis para melhora de poros dilatados, textura irregular e linhas finas.',
    duration: '60 min',
    highlight: 'Estímulo de colágeno',
    accent: 'nude',
    iconName: 'flower',
  },
  {
    id: 'drenagem-linfatica',
    category: 'corporal',
    title: 'Drenagem Linfática Manual',
    description:
      'Manobras suaves e rítmicas que reduzem a retenção de líquidos, aliviam o inchaço nas pernas e promovem sensação imediata de leveza.',
    duration: '60 min',
    highlight: 'Desinchaço & Leveza',
    accent: 'sage',
    iconName: 'waves',
  },
  {
    id: 'massagem-modeladora',
    category: 'corporal',
    title: 'Massagem Modeladora',
    description:
      'Técnica vigorosa com ativos termogênicos suaves para ativar a circulação local, auxiliar na definição do contorno corporal e melhorar o aspecto da celulite.',
    duration: '50 min',
    highlight: 'Contorno corporal',
    accent: 'nude',
    iconName: 'activity',
  },
  {
    id: 'aromaterapia',
    category: 'corporal',
    title: 'Relaxante com Aromaterapia',
    description:
      'Massagem terapêutica com óleos essenciais puros (lavanda e camomila) para alívio de tensões musculares, estresse e melhora da qualidade do sono.',
    duration: '60 min',
    highlight: 'Equilíbrio & Pausa',
    accent: 'sage',
    iconName: 'leaf',
  },
];

export const PRICE_ITEMS: PriceItem[] = [
  {
    id: 'avaliacao',
    title: 'Avaliação Estética Personalizada',
    description:
      'Anamnese detalhada, análise do tipo de pele e montagem de protocolo individual (30 min).',
    priceDisplay: 'Gratuita',
    priceValue: 0,
    badge: 'Cortesia',
    badgeAccent: 'nude',
    categories: ['facial', 'corporal'],
    selectLabel: '1ª Avaliação Gratuita (Recomendado)',
  },
  {
    id: 'limpeza',
    title: 'Limpeza de Pele Profunda',
    description:
      'Inclui higienização, esfoliação, extração, alta frequência e máscara calmante (75 min).',
    priceDisplay: 'R$ 130',
    priceValue: 130,
    categories: ['facial'],
    selectLabel: 'Limpeza de Pele Profunda — R$ 130',
  },
  {
    id: 'peeling',
    title: 'Peeling Químico Suave + Revitalização',
    description:
      'Renovação celular com ácidos de baixa irritabilidade + fotoproteção final (45 min).',
    priceDisplay: 'R$ 150',
    priceValue: 150,
    categories: ['facial'],
    selectLabel: 'Peeling Químico Suave — R$ 150',
  },
  {
    id: 'hidragloss-price',
    title: 'Hidragloss Labial',
    description:
      'Hidratação profunda com blend de ácido hialurônico e vitaminas para lábios macios (40 min).',
    priceDisplay: 'R$ 120',
    priceValue: 120,
    categories: ['facial'],
    selectLabel: 'Hidragloss Labial — R$ 120',
  },
  {
    id: 'microagulhamento-price',
    title: 'Microagulhamento Facial com Drug Delivery',
    description:
      'Cartucho descartável individual + sérum estéril de vitamina C ou ácido hialurônico (60 min).',
    priceDisplay: 'R$ 220',
    priceValue: 220,
    categories: ['facial'],
    selectLabel: 'Microagulhamento Facial — R$ 220',
  },
  {
    id: 'drenagem-price',
    title: 'Drenagem Linfática Manual (Sessão Avulsa)',
    description:
      'Corpo inteiro com foco em redução de edemas e bem-estar circulatório (60 min).',
    priceDisplay: 'R$ 110',
    priceValue: 110,
    categories: ['corporal'],
    selectLabel: 'Drenagem Linfática Manual — R$ 110',
  },
  {
    id: 'massagem-price',
    title: 'Massagem Modeladora ou Relaxante',
    description:
      'Escolha entre contorno corporal ativo ou relaxamento profundo com óleos essenciais (50–60 min).',
    priceDisplay: 'R$ 120',
    priceValue: 120,
    categories: ['corporal'],
    selectLabel: 'Massagem Modeladora / Relaxante — R$ 120',
  },
  {
    id: 'combo-pele',
    title: 'Combo Pele Renovada (Limpeza + Peeling Suave)',
    description:
      '2 sessões estratégicas (com intervalo de 15 dias) para limpeza profunda e luminosidade.',
    priceDisplay: 'R$ 240',
    originalPrice: 'R$ 280',
    priceValue: 240,
    badge: 'Mais Pedido',
    badgeAccent: 'sage',
    categories: ['pacotes'],
    selectLabel: 'Combo Pele Renovada — R$ 240',
  },
  {
    id: 'pacote-drenagem',
    title: 'Pacote 4 Sessões de Drenagem Linfática',
    description:
      'Ideal para manter a constância semanal e potencializar a redução de retenção hídrica.',
    priceDisplay: 'R$ 380',
    originalPrice: 'R$ 440',
    priceValue: 380,
    badge: 'Economize R$ 60',
    badgeAccent: 'nude',
    categories: ['pacotes'],
    selectLabel: 'Pacote 4 Sessões Drenagem — R$ 380',
  },
];
