export const SITE = {
  title: 'Trading Systems Notes',
  description:
    'Catatan engineering sistem trading: pengembangan MT5/MQL5, riset pasar, dan manajemen risiko.',
  author: 'Fredi Susanto',
  affiliation: 'Kantor Camat Bengalon, Kutai Timur',
  lang: 'id',
};

export const CATEGORIES = [
  {
    slug: 'mt5-mql5',
    label: 'MT5 & MQL5 Dev',
    description: 'Expert Advisor, indikator, dan seluk-beluk MetaTrader 5.',
  },
  {
    slug: 'market-research',
    label: 'Market Research',
    description: 'Analisis struktur pasar, sesi, dan observasi data.',
  },
  {
    slug: 'risk-backtest',
    label: 'Risk & Backtest',
    description: 'Position sizing, drawdown, dan metodologi pengujian strategi.',
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export function getCategory(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug);
}
