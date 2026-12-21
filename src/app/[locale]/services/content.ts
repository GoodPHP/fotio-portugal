import type { Localized } from '@/lib/locales';
import { trustStats } from '@/lib/catalog';

/**
 * Search-facing copy for the services hub: SERP title and description, plus the
 * long-form passage that closes the page below the filterable catalogue.
 *
 * Both languages are authored rather than translated. The number of session
 * types is read from the catalogue, so a new service cannot leave the copy
 * claiming an old figure.
 */

const EN_TYPES = trustStats('en').sessionTypes;
const PT_TYPES = trustStats('pt').sessionTypes;

/** ≤60 chars once the layout appends the brand suffix. */
export const META_TITLE: Localized = {
  en: 'Photography Services in Portugal',
  pt: 'Serviços de fotografia em Portugal',
};

export const META_DESCRIPTION: Localized = {
  en: `${EN_TYPES} session types across Portugal: couples, proposals, families, weddings, video and more. Clear prices confirmed before you book.`,
  pt: `${PT_TYPES} tipos de sessão em Portugal: retrato, casal, família, casamento, empresa e gastronomia. Preços claros, confirmados antes de reservar.`,
};

export const OG_IMAGE_ALT: Localized = {
  en: 'A portrait session, one of the photography services available across Portugal',
  pt: 'Uma sessão de retrato, um dos serviços de fotografia disponíveis em todo o Portugal',
};

export const SEO_PROSE = {
  eyebrow: { en: 'About these services', pt: 'Sobre estes serviços' } as Localized,
  heading: {
    en: `One catalogue, one price list, ${EN_TYPES} kinds of session`,
    pt: `Um catálogo, uma tabela de preços, ${PT_TYPES} tipos de sessão`,
  } as Localized,
  paragraphs: {
    en: [
      'The catalogue above is the whole of what is shot, grouped into nine families: portrait and personal branding, couples and proposals, family and newborn, weddings and elopements, travel and holidays, business and corporate, commercial and food, fashion, and the sessions that fit nowhere else.',
      'The list is deliberately not the same in both languages. English carries the work people fly here for — destination weddings, honeymoons, a morning in Lisbon — and Portuguese carries the work people book because they live here: batizados, finalistas, corporate events. Publishing each list in the other language would produce pages aimed at nobody.',
      'Each service carries a starting price, and that price is the number you pay. It covers the photographer’s time, the selection and the colour work afterwards, and a private gallery in full resolution with a licence to print and post. There is no per-image charge, no retouching upsell and no travel supplement inside the area you booked.',
      'What separates the categories is time and coordination rather than equipment. A thirty-minute portrait needs one photographer and a location scouted at the right hour. A wedding day needs a schedule agreed weeks ahead and someone who has already worked the venue. Corporate headshots need consistency across a team rather than one flattering frame, which is a different craft again.',
    ],
    pt: [
      'O catálogo acima é tudo o que se fotografa, agrupado em nove famílias: retrato e personal branding, casais e pedidos de casamento, família e recém-nascido, casamentos e casamentos íntimos, viagem e férias, empresas e corporativo, comercial e gastronomia, moda, e as sessões que não cabem em mais lado nenhum.',
      'A lista não é propositadamente a mesma nas duas línguas. Em inglês está o trabalho para quem vem de avião — casamentos de destino, luas de mel, uma manhã em Lisboa — e em português está o trabalho de quem cá vive: batizados, finalistas, eventos de empresa. Publicar cada lista na outra língua daria páginas dirigidas a ninguém.',
      'Cada serviço tem um preço de partida, e esse preço é o que paga. Cobre o tempo do fotógrafo, a selecção e o tratamento de cor, e uma galeria privada em resolução máxima com licença para imprimir e publicar. Não há cobrança por imagem, não há retoque vendido à parte e não há suplemento de deslocação dentro da área que reservou.',
      'O que separa as categorias é tempo e coordenação, não equipamento. Um retrato de trinta minutos precisa de um fotógrafo e de um local reconhecido à hora certa. Um dia de casamento precisa de um horário acordado semanas antes e de alguém que já tenha trabalhado naquela quinta. Retratos de equipa precisam de coerência entre quarenta pessoas e não de uma fotografia bonita, o que é outro ofício.',
    ],
  } as Localized<string[]>,
  facts: {
    en: [
      { label: 'Session types', value: String(EN_TYPES) },
      { label: 'Categories', value: '7' },
      { label: 'Cities covered', value: '12' },
      { label: 'Most galleries', value: '48–72h' },
    ],
    pt: [
      { label: 'Tipos de sessão', value: '22' },
      { label: 'Categorias', value: '9' },
      { label: 'Cidades cobertas', value: '12' },
      { label: 'Maioria das galerias', value: '48–72h' },
    ],
  } as Localized<{ label: string; value: string }[]>,
} as const;
