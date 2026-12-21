import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Picture from '@/components/Picture';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import {
  getServiceById,
  getServiceBySlug,
  getCategoryLabel,
  publishedServices,
  publishedCitiesForService,
  serviceSlug,
  serviceExistsIn,
  localizedCityName,
} from '@/lib/catalog';
import { isServicePublished } from '@/lib/publishSchedule';
import { type Locale, isLocale, tx } from '@/lib/locales';
import { SITE_NAME, formatPrice, formatDuration, formatDelivery, formatPhotoCount, whatsappBookingLink } from '@/lib/site';
import { CTA } from '@/lib/cta';
import { FROM_PRICE, REPLY_TIME } from '@/lib/promises';
import { trackAttrs } from '@/lib/analytics';
import { serviceSlot, absoluteOgImage, ogImagePath, hasImage } from '@/lib/images';
import { buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/urls';
import {
  graph,
  serviceOfferNode,
  faqNode,
  breadcrumbNode,
  webPageNode,
  itemListNode,
} from '@/lib/jsonld';
import { SERVICE_SEO } from '@/lib/data/service-seo';
import { SERVICE_LANDING } from '@/lib/data/service-landing';
import type { Service } from '@/lib/types';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import RelatedGuides from '@/components/RelatedGuides';
import SeoProse from '@/components/SeoProse';
import { FadeIn, Stagger, StaggerItem } from '@/components/Motion';
import PortfolioGrid from '@/components/PortfolioGrid';
import { ServiceAudience, ServicePrepare, ServiceProcess, TrustList } from '@/components/ServiceLanding';
import { WhatsAppIcon } from '@/components/Icons';
import CtaPair from '@/components/CtaPair';
import CtaBand from '@/components/CtaBand';
import Breadcrumbs from '@/components/Breadcrumbs';
import Photographers from '@/components/Photographers';
import ClientStories from '@/components/ClientStories';
import { portfolioImages } from '@/lib/portfolio';
import { bookHref as bookHrefFor, leafHref, serviceHref, serviceAlternateParams } from '@/lib/routes';
import { PROMO_IDS } from '@/lib/promo';
import PromoLink from '@/components/promo/PromoLink';
import VideoServicePage from '@/components/VideoServicePage';

// Fully prerendered — see the note on the leaf route. Releasing the next batch
// of drip-published pages is a rebuild, not a revalidation.
export const dynamic = 'force-static';
export const dynamicParams = false;

interface ServicePageProps {
  params: Promise<{ locale: Locale; service: string }>;
}

// Prerender only currently-published services; the rest render on demand
// (dynamicParams defaults to true) once their slot passes.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale;
  if (!isLocale(locale)) return [];
  return publishedServices()
    .filter((s) => serviceExistsIn(s, locale))
    .map((s) => ({ service: serviceSlug(s, locale) }));
}

/**
 * SERP copy for a service, authored in `service-seo.ts`.
 *
 * The fallbacks below are what shipped before: a title that named the service
 * and nothing else, and — for the eighteen services with no `description` — one
 * shared sentence. They stay so a newly added service renders rather than
 * throws; `check-seo.ts` fails the build if a published service uses them.
 */
function serviceMetaTitle(service: Service, name: string, locale: Locale): string {
  const authored = SERVICE_SEO[service.slug]?.title;
  if (authored) return tx(authored, locale);
  return { en: `${name} — Photographer in Portugal`, pt: `${name} — fotógrafo em Portugal` }[locale];
}

function serviceMetaDescription(service: Service, name: string, locale: Locale): string {
  const authored = SERVICE_SEO[service.slug]?.description;
  if (authored) return tx(authored, locale);
  return serviceDescription(name, locale, tx(service.description ?? { en: '' }, locale) || undefined);
}

function serviceDescription(name: string, locale: Locale, fallback?: string): string {
  if (fallback) return fallback;
  return {
    en: `Professional ${name} photography with vetted local photographers. Fixed pricing and private gallery in 48-72h.`,
    pt: `Fotografia de ${name.toLowerCase()} com fotógrafos locais verificados. Preço fixo e galeria privada em 48-72 h.`,
  }[locale];
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { locale, service: serviceParam } = await params;
  const service = getServiceBySlug(serviceParam, locale);
  if (!service) return {};

  const name = tx(service.name, locale);

  return buildMetadata({
    locale,
    route: '/services/[service]',
    alternates: serviceAlternateParams(service),
    title: serviceMetaTitle(service, name, locale),
    description: serviceMetaDescription(service, name, locale),
    ogImage: ogImagePath(serviceSlot(service.slug)),
    // Video services borrow a photograph as their poster; the alt says so
    // rather than calling it footage.
    ogImageAlt:
      service.category === 'video'
        ? { en: `${name} in Portugal by the ${SITE_NAME} network`, pt: `${name} em Portugal, pela rede ${SITE_NAME}` }[locale]
        : {
            en: `A ${name.toLowerCase()} photographed by the ${SITE_NAME} network in Portugal`,
            pt: `Uma sessão de ${name.toLowerCase()} fotografada pela rede ${SITE_NAME} em Portugal`,
          }[locale],
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { locale, service: serviceParam } = await params;
  setRequestLocale(locale);

  const service = getServiceBySlug(serviceParam, locale);
  if (!service) notFound();
  // Not yet at its drip-publish slot → behave as if it does not exist.
  if (!isServicePublished(service.slug)) notFound();

  // Video services have their own template; every photo session below is unchanged.
  if (service.category === 'video') return <VideoServicePage service={service} locale={locale} />;

  const name = tx(service.name, locale);
  const description = serviceDescription(name, locale, tx(service.description ?? { en: '' }, locale) || undefined);
  const deliverables = tx(service.deliverables, locale);
  const categoryLabel = getCategoryLabel(service.category, locale);
  const landing = SERVICE_LANDING[service.slug];
  const price = formatPrice(service.initialPrice, locale);
  // Per-service portfolio gallery (empty until stock photos are fetched).
  const portfolio = portfolioImages(service.slug);
  // Only link to leaf pages (service × city) that are already published, so the
  // grid never points at a 404.
  const cities = publishedCitiesForService(service.slug, locale);
  // The wedding page links its smaller sibling, which had almost no links in.
  const elopement = service.slug === 'wedding' ? getServiceById('elopement') : undefined;

  // The booking form preselects the service, so the reader arrives at a form
  // that already knows what they came for.
  const bookHref = bookHrefFor({ service });
  // Places that name this session among their most-booked — the "Lisbon,
  // Porto, the Algarve and beyond" line under the heading. Taken from each
  // city's curated list, so it only names places that really offer it.
  const signaturePlaces = cities.filter((c) => c.topServices.includes(service.slug));

  // Every reassurance here is a claim the site already makes elsewhere — the
  // contact page's reply time, the booking page's weather policy and quote —
  // so the service page cannot promise more than the terms do.
  const labels = {
    breadcrumbHome: { en: 'Home', pt: 'Início' }[locale],
    breadcrumbServices: { en: 'Sessions', pt: 'Sessões' }[locale],
    inPortugal: { en: 'in Portugal', pt: 'em Portugal' }[locale],
    delivery: { en: 'Gallery delivery', pt: 'Entrega da galeria' }[locale],
    includedTitle: { en: 'What’s included', pt: 'O que está incluído' }[locale],
    citiesTitle: { en: `Book ${name} in your city`, pt: `Reservar ${name.toLowerCase()} na sua cidade` }[locale],
    citiesIntro: { en: `Available in ${cities.length} Portuguese cities and destinations. Choose yours.`, pt: `Disponível em ${cities.length} cidades e destinos portugueses. Escolha o seu.` }[locale],
    faqTitle: { en: `Frequently asked questions about ${name}`, pt: `Perguntas frequentes sobre ${name.toLowerCase()}` }[locale],
    portfolioEyebrow: { en: 'Portfolio', pt: 'Portefólio' }[locale],
    portfolioTitle: { en: `${name} portfolio`, pt: `Portefólio de ${name.toLowerCase()}` }[locale],
    portfolioSubtitle: { en: `A selection of ${name.toLowerCase()} shots to inspire your shoot.`, pt: `Uma selecção de fotografias de ${name.toLowerCase()} para inspirar a sua sessão.` }[locale],
    from: { en: 'Starting from', pt: 'Desde' }[locale],
    duration: { en: 'Duration', pt: 'Duração' }[locale],
    photos: { en: 'Edited photos', pt: 'Fotografias editadas' }[locale],
    checkAvailability: tx(CTA.checkAvailability, locale),
    whatsapp: tx(CTA.chatWhatsapp, locale),
    noDeposit: { en: 'No payment to check availability.', pt: 'Ver disponibilidade não obriga a pagamento.' }[locale],
    trustLabel: { en: 'Booking terms', pt: 'Condições de reserva' }[locale],
    trust: {
      en: ['Reply within about 2 hours on working days', 'Price confirmed before you pay', 'Free weather rescheduling'],
      pt: ['Resposta em cerca de 2 horas nos dias úteis', 'Preço confirmado antes de pagar', 'Remarcação gratuita por mau tempo'],
    }[locale],
    audienceEyebrow: { en: 'Who it is for', pt: 'Para quem é' }[locale],
    audienceHeading: { en: 'Who books this, and why', pt: 'Quem marca, e porquê' }[locale],
    processEyebrow: { en: 'How it works', pt: 'Como funciona' }[locale],
    processHeading: { en: 'From the first message to your gallery', pt: 'Da primeira mensagem à sua galeria' }[locale],
    processNote: {
      en: 'Four details — place, date, session and how to reach you — are enough for a written quote. Nothing to pay to ask.',
      pt: 'Quatro dados — sítio, data, sessão e contacto — chegam para um orçamento por escrito. Não paga nada para perguntar.',
    }[locale],
    prepareEyebrow: { en: 'Before the session', pt: 'Antes da sessão' }[locale],
    prepareHeading: { en: 'How to prepare', pt: 'Como se preparar' }[locale],
    prepareIntro: {
      en: 'Short, practical, and the part most people skip. None of it costs anything, and all of it shows in the photographs.',
      pt: 'Curto, prático, e a parte que quase toda a gente salta. Nada disto custa dinheiro, e tudo se nota nas fotografias.',
    }[locale],
    ctaHeading: { en: `${name}, from ${price}`, pt: `${name}, desde ${price}` }[locale],
    ctaText: {
      en: `Tell us the place and the date and we’ll match you with a local photographer. ${tx(REPLY_TIME, 'en')}`,
      pt: `Diga-nos o sítio e a data e encontramos um fotógrafo local. ${tx(REPLY_TIME, 'pt')}`,
    }[locale],
    availableIn: { en: 'Popular in', pt: 'Procurada em' }[locale],
    andMore: { en: 'and beyond', pt: 'e não só' }[locale],
  };

  const waHref = whatsappBookingLink({ session: name }, locale);

  // Catalogue questions first, then the buyer's questions from the landing
  // copy — one list, rendered once and emitted once as FAQPage.
  const faqEntries = [...(service.faqs ?? []), ...(landing?.faqs ?? [])].map((f) => ({
    question: tx(f.question, locale),
    answer: tx(f.answer, locale),
  }));

  const url = absoluteUrl(locale, '/services/[service]', { service: serviceSlug(service, locale) });
  const citiesListId = `${url}#cities`;
  const slot = serviceSlot(service.slug);
  const image = hasImage(slot) ? absoluteOgImage(ogImagePath(slot)) : undefined;
  const jsonLd = graph([
    webPageNode({
      url,
      name: serviceMetaTitle(service, name, locale),
      description: serviceMetaDescription(service, name, locale),
      locale,
      image,
      mainEntityId: citiesListId,
    }),
    serviceOfferNode({
      serviceSlug: service.slug,
      serviceName: name,
      description,
      price: service.initialPrice,
      locale,
      url,
      image,
    }),
    // Built from `cities`, the array the grid renders, so the list cannot
    // advertise a leaf the page does not link to.
    itemListNode(
      cities.map((city) => ({
        name: localizedCityName(city, locale),
        url: absoluteUrl(locale, '/services/[service]/[city]', {
          ...leafHref(service, city, locale).params,
        }),
      })),
      { id: citiesListId, name: labels.citiesTitle },
    ),
    // Twenty of the thirty-three services have no authored FAQ, and every one
    // of them was emitting an FAQPage with an empty mainEntity.
    ...(faqEntries.length > 0 ? [faqNode(faqEntries)] : []),
    breadcrumbNode([
      { name: labels.breadcrumbHome, url: absoluteUrl(locale, '/') },
      { name: labels.breadcrumbServices, url: absoluteUrl(locale, '/services') },
      { name, url },
    ]),
  ]);
  const seoProse = SERVICE_SEO[service.slug];

  return (
    <main>
      <JsonLd data={jsonLd} />

      {/* Hero + price card */}
      <section aria-labelledby="service-heading" className="relative overflow-hidden">
        <div className="relative mx-auto grid max-w-[92rem] gap-12 px-6 pb-12 pt-12 lg:grid-cols-12 lg:pt-16">
          <div className="lg:col-span-7">
            <Breadcrumbs
              items={[
                { name: labels.breadcrumbHome, href: '/' },
                { name: labels.breadcrumbServices, href: '/services' },
                { name },
              ]}
            />

            <FadeIn instant className="mt-6">
              <div className="relative isolate mb-7 flex aspect-[16/9] flex-col justify-end overflow-hidden rounded-card p-6 text-white sm:p-8">
                <Picture
                  slot={slot}
                  alt={name}
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="absolute inset-0 -z-10 object-cover"
                  fill
                  priority
                />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <span className="font-mono text-xs uppercase tracking-widest text-brand-cream">{categoryLabel}</span>
              </div>
              {/* The heading says what and where — "Couple session in Portugal" —
                  because that is the query; the promise underneath sells it. */}
              <h1 id="service-heading" className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-brand-dark sm:text-6xl">
                {name} <span className="text-brand-muted">{labels.inPortugal}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-dark">
                {landing ? tx(landing.promise, locale) : description}
              </p>
              {signaturePlaces.length > 0 && (
                <p className="mt-3 text-sm text-brand-muted">
                  {labels.availableIn}{' '}
                  {signaturePlaces
                    .slice(0, 4)
                    .map((c) => localizedCityName(c, locale))
                    .join(', ')}{' '}
                  {labels.andMore}
                </p>
              )}

              <CtaPair locale={locale} context="hero" service={service} className="mt-8" />
              <TrustList items={labels.trust} label={labels.trustLabel} />
            </FadeIn>

            {/* What's included */}
            <FadeIn instant delay={0.1} className="mt-10">
              <h2 className="font-display text-2xl font-bold tracking-tight text-brand-dark">{labels.includedTitle}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-card-sm border border-brand-rule bg-brand-tile px-4 py-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-brand-orange-deep text-white" aria-hidden="true">
                      <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    <span className="text-sm leading-snug text-brand-dark">{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          {/* Price card */}
          <FadeIn instant delay={0.15} className="lg:col-span-5">
            <aside data-surface="dark" aria-label="Pricing" className="sticky top-24 rounded-card bg-brand-dark p-8 text-white">
              <p className="text-sm text-brand-muted">{labels.from}</p>
              <p className="mt-1 font-display text-5xl font-bold">{price}</p>

              <dl className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-brand-muted">{labels.duration}</dt>
                  <dd className="font-semibold">{formatDuration(service.durationMinutes, locale)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-brand-muted">{labels.photos}</dt>
                  <dd className="font-semibold">{formatPhotoCount(service)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-brand-muted">{labels.delivery}</dt>
                  <dd className="font-semibold">{formatDelivery(service.deliveryHours, locale)}</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-brand-muted">{tx(FROM_PRICE.body, locale)}</p>

              <Link
                href={bookHref}
                className="btn btn-primary mt-6 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                {...trackAttrs('cta_check_availability', { context: 'price-card', service: service.slug })}
              >
                {labels.checkAvailability}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline mt-3 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                {...trackAttrs('whatsapp_clicked', { context: 'price-card', service: service.slug })}
              >
                <WhatsAppIcon />
                {labels.whatsapp}
              </a>
              <p className="mt-4 text-center text-xs text-brand-muted">{labels.noDeposit}</p>
            </aside>
          </FadeIn>
        </div>
      </section>

      {landing && (
        <ServiceAudience
          headingId="service-audience-heading"
          eyebrow={labels.audienceEyebrow}
          heading={labels.audienceHeading}
          points={tx(landing.audience, locale)}
        />
      )}

      {/* Service portfolio gallery */}
      <PortfolioGrid
        images={portfolio}
        eyebrow={labels.portfolioEyebrow}
        title={labels.portfolioTitle}
        subtitle={labels.portfolioSubtitle}
        alt={name}
        locale={locale}
      />

      {landing && (
        <ServiceProcess
          headingId="service-process-heading"
          eyebrow={labels.processEyebrow}
          heading={labels.processHeading}
          steps={tx(landing.process, locale)}
          cta={{ href: bookHref, label: labels.checkAvailability, note: labels.processNote }}
        />
      )}

      {landing && (
        <ServicePrepare
          headingId="service-prepare-heading"
          eyebrow={labels.prepareEyebrow}
          heading={labels.prepareHeading}
          intro={labels.prepareIntro}
          items={tx(landing.prepare, locale)}
        />
      )}

      {service.slug === 'proposal' && (
        <section aria-labelledby="service-xmas-heading" className="mx-auto max-w-[92rem] px-6 pb-12">
          <div className="tile flex flex-col gap-4 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="service-xmas-heading" className="font-display text-2xl font-bold text-brand-dark">
                {{ en: 'Proposing at Christmas or New Year?', pt: 'Vai pedir em casamento no Natal ou no Ano Novo?' }[locale]}
              </h2>
              <p className="mt-2 text-brand-muted">
                {{
                  en: 'Where the lights are in Lisbon, Sintra and Porto, the December sunset, and the plan B for rain.',
                  pt: 'Onde estão as luzes em Lisboa, Sintra e no Porto, o pôr do sol de dezembro e o plano B para a chuva.',
                }[locale]}
              </p>
            </div>
            <PromoLink href="/services/christmas-proposal" promoId={PROMO_IDS.proposal} placement="proposal_service" className="btn btn-outline justify-center">
              {{ en: 'Christmas proposal', pt: 'Pedido de casamento no Natal' }[locale]}
            </PromoLink>
          </div>
        </section>
      )}

      {service.slug === 'wedding' && elopement && isServicePublished(elopement.slug) && serviceExistsIn(elopement, locale) && (
        <section aria-labelledby="service-elopement-heading" className="mx-auto max-w-[92rem] px-6 pb-12">
          <div className="tile flex flex-col gap-4 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="service-elopement-heading" className="font-display text-2xl font-bold text-brand-dark">
                {{ en: 'Just the two of you?', pt: 'Só os dois?' }[locale]}
              </h2>
              <p className="mt-2 text-brand-muted">
                {{
                  en: `An elopement is ${elopement.durationMinutes / 60} hours and ${formatPhotoCount(elopement)} photographs, and the day can move with the weather — from ${formatPrice(elopement.initialPrice, 'en')}.`,
                  pt: `Um casamento íntimo são ${elopement.durationMinutes / 60} horas e ${formatPhotoCount(elopement)} fotografias, e o dia pode mudar com o tempo — desde ${formatPrice(elopement.initialPrice, 'pt')}.`,
                }[locale]}
              </p>
            </div>
            <Link href={serviceHref(elopement, locale)} className="btn btn-outline justify-center">
              {{ en: 'See elopement photography', pt: 'Ver casamento íntimo' }[locale]}
            </Link>
          </div>
        </section>
      )}

      {/* Cities grid */}
      <section aria-labelledby="service-cities-heading" className="bg-brand-sand py-16">
        <div className="mx-auto max-w-[92rem] px-6">
          <FadeIn>
            <h2 id="service-cities-heading" className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              {labels.citiesTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-brand-muted">{labels.citiesIntro}</p>
          </FadeIn>

          <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {cities.map((city) => (
              <StaggerItem key={city.slug}>
                <Link
                  href={leafHref(service, city, locale)}
                  className="group flex items-center justify-between rounded-card-sm border border-brand-rule bg-brand-tile px-5 py-5 transition-all hover:border-brand-orange/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange-deep"
                >
                  <span>
                    <span className="block font-display text-lg font-semibold text-brand-dark">{localizedCityName(city, locale)}</span>
                    <span className="block text-xs text-brand-muted">{tx(city.region, locale)}</span>
                  </span>
                  <span className="text-brand-muted transition-colors group-hover:text-brand-orange-deep" aria-hidden="true">→</span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>


      <Photographers locale={locale} serviceId={service.slug} />
      <ClientStories locale={locale} serviceSlug={service.slug} />

      <RelatedGuides locale={locale} headingId="service-guides-heading" serviceId={service.slug} />

      <Faq headingId="service-faq-heading" title={labels.faqTitle} entries={faqEntries} />

      <CtaBand
        headingId="service-cta-heading"
        heading={labels.ctaHeading}
        text={labels.ctaText}
        locale={locale}
        context="service-final"
        service={service}
      />

      {seoProse && (
        <SeoProse
          headingId="service-seo-heading"
          eyebrow={{ en: 'About this session', pt: 'Sobre esta sessão' }[locale]}
          heading={tx(seoProse.heading, locale)}
          paragraphs={tx(seoProse.paragraphs, locale)}
          facts={[
            { label: labels.from, value: price },
            { label: labels.duration, value: formatDuration(service.durationMinutes, locale) },
            { label: labels.photos, value: formatPhotoCount(service) },
            {
              label: { en: 'Cities', pt: 'Cidades' }[locale],
              value: `${cities.length}`,
            },
          ]}
        />
      )}
    </main>
  );
}
