import type { BlogPost } from '../../types';
import type { Locale } from '../../locales';
import type { ArticleLocale } from '../types';
import { en } from './en';
import { pt } from './pt';

const CONTENT: Record<Locale, ArticleLocale> = { en, pt };

function localized<T>(pick: (content: ArticleLocale) => T) {
  return { en: pick(CONTENT.en), pt: pick(CONTENT.pt) };
}

const faqs = en.faqs.map((_, i) => ({
  question: localized((c) => (c.faqs[i] ?? en.faqs[i]).question),
  answer: localized((c) => (c.faqs[i] ?? en.faqs[i]).answer),
}));

/** What a photographer costs in Portugal, by our own published prices, and how to compare quotes. */
export const PHOTOGRAPHER_COST_PORTUGAL: BlogPost = {
  slug: 'photographer-cost-portugal',
  date: '2026-11-30',
  updated: '2026-12-03',
  readTime: '5 min',
  cover: 'services/family',
  title: localized((c) => c.title),
  summary: localized((c) => c.summary),
  coverAlt: localized((c) => c.coverAlt),
  section: localized((c) => c.section),
  content: localized((c) => c.body),
  faqs,
  cluster: 'portugal',
  relatedServices: ['couple', 'family', 'proposal', 'wedding', 'elopement'],
};
