import Picture from '@/components/Picture';
import { Link } from '@/i18n/navigation';
import { getCategoryLabel, getServiceById, publishedServices, serviceExistsIn, serviceSlug } from '@/lib/catalog';
import { type Locale, tx } from '@/lib/locales';
import { formatPrice, formatDuration, formatDelivery, whatsappBookingLink } from '@/lib/site';
import { CTA } from '@/lib/cta';
import { REPLY_TIME } from '@/lib/promises';
import { trackAttrs } from '@/lib/analytics';
import { serviceSlot, absoluteOgImage, ogImagePath, hasImage } from '@/lib/images';
import { absoluteUrl } from '@/lib/urls';
import { graph, serviceOfferNode, faqNode, breadcrumbNode, webPageNode } from '@/lib/jsonld';
import { SERVICE_SEO } from '@/lib/data/service-seo';
import { SERVICE_LANDING } from '@/lib/data/service-landing';
import { VIDEO_EXTRAS } from '@/lib/data/service-video';
import type { Service } from '@/lib/types';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import SeoProse from '@/components/SeoProse';
import { FadeIn } from '@/components/Motion';
import { ServiceAudience, ServicePrepare, ServiceProcess, TrustList } from '@/components/ServiceLanding';
import { WhatsAppIcon, ArrowIcon } from '@/components/Icons';
import CtaPair from '@/components/CtaPair';
import CtaBand from '@/components/CtaBand';
import Breadcrumbs from '@/components/Breadcrumbs';
import { bookHref as bookHrefFor, serviceHref } from '@/lib/routes';

/**
 * The page of a video service: reels, wedding film, drone, hotel or brand film.
 *
 * Its own template rather than branches inside the photo session page, so the
 * twenty-two photo pages render exactly as before. It keeps the same blocks in
 * the same order — hero, what is included, price card, who it is for, how it
 * works, how to prepare, FAQ, closing call to action, long-form passage — and
 * the same booking form, WhatsApp link and analytics events, with `service`
 * set to the video service. What it changes is what a film needs: footage
 * instead of a photo count, no "book in your city" grid (video is sold
 * nationally), a panel for combining with a photo session and, for the drone,
 * the flying rules.
 */
export default function VideoServicePage({ service, locale }: { service: Service; locale: Locale }) {
  const name = tx(service.name, locale);
  const description = tx(service.description ?? { en: name }, locale);
  const deliverables = tx(service.deliverables, locale);
  const categoryLabel = getCategoryLabel(service.category, locale);
  const landing = SERVICE_LANDING[service.slug];
  const seo = SERVICE_SEO[service.slug];
  const extra = VIDEO_EXTRAS[service.slug];
  const price = formatPrice(service.initialPrice, locale);
  const output = service.videoOutput ? tx(service.videoOutput, locale) : undefined;
  const bookHref = bookHrefFor({ service });
  const waHref = whatsappBookingLink({ session: name }, locale);

  // Photo sessions to combine with, and the other video services — only those
  // that have a page in this language, so no link here can 404.
  const combineWith = (extra?.combine.services ?? [])
    .map((id) => getServiceById(id))
    .filter((s): s is Service => Boolean(s) && serviceExistsIn(s!, locale));
  const otherVideo = publishedServices(locale).filter((s) => s.category === 'video' && s.slug !== service.slug);

  const labels = {
    breadcrumbHome: { en: 'Home', pt: 'Início' }[locale],
    breadcrumbServices: { en: 'Sessions', pt: 'Sessões' }[locale],
    inPortugal: { en: 'in Portugal', pt: 'em Portugal' }[locale],
    includedTitle: { en: 'What’s included', pt: 'O que está incluído' }[locale],
    from: { en: 'Starting from', pt: 'Desde' }[locale],
    filming: { en: 'Filming time', pt: 'Tempo de filmagem' }[locale],
    output: { en: 'You receive', pt: 'Recebe' }[locale],
    delivery: { en: 'Delivery', pt: 'Entrega' }[locale],
    fromNote: {
      en: 'A “from” price covers the filming time, the edits and the delivery time listed here. Anything beyond that — more time, a second camera, travel to the islands — is quoted in writing before you pay anything.',
      pt: 'Um preço “desde” cobre o tempo de filmagem, as montagens e o prazo de entrega aqui indicados. Tudo o que for além disso — mais tempo, uma segunda câmara, deslocação às ilhas — é orçamentado por escrito antes de pagar o que quer que seja.',
    }[locale],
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
    processHeading: { en: 'From the first message to the final cut', pt: 'Da primeira mensagem à montagem final' }[locale],
    processNote: {
      en: 'Four details — place, date, what the video is for and how to reach you — are enough for a written quote. Nothing to pay to ask.',
      pt: 'Quatro dados — sítio, data, para que serve o vídeo e contacto — chegam para um orçamento por escrito. Não paga nada para perguntar.',
    }[locale],
    prepareEyebrow: { en: 'Before the filming', pt: 'Antes da filmagem' }[locale],
    prepareHeading: { en: 'How to prepare', pt: 'Como se preparar' }[locale],
    prepareIntro: {
      en: 'A few minutes of preparation saves an hour on the day, and all of it shows in the final cut.',
      pt: 'Alguns minutos de preparação poupam uma hora no dia, e tudo se nota na montagem final.',
    }[locale],
    combineEyebrow: { en: 'Photo + video', pt: 'Fotografia + vídeo' }[locale],
    otherVideoTitle: { en: 'Other video services', pt: 'Outros serviços de vídeo' }[locale],
    fromShort: { en: 'from', pt: 'desde' }[locale],
    faqTitle: { en: `Frequently asked questions about ${name}`, pt: `Perguntas frequentes sobre ${name.toLowerCase()}` }[locale],
    ctaHeading: { en: `${name}, from ${price}`, pt: `${name}, desde ${price}` }[locale],
    ctaText: {
      en: `Tell us the place, the date and what the video is for, and we’ll send a written quote. ${tx(REPLY_TIME, 'en')}`,
      pt: `Diga-nos o sítio, a data e para que serve o vídeo, e enviamos um orçamento por escrito. ${tx(REPLY_TIME, 'pt')}`,
    }[locale],
    seoEyebrow: { en: 'About this service', pt: 'Sobre este serviço' }[locale],
  };

  const faqEntries = [...(service.faqs ?? []), ...(landing?.faqs ?? [])].map((f) => ({
    question: tx(f.question, locale),
    answer: tx(f.answer, locale),
  }));

  const url = absoluteUrl(locale, '/services/[service]', { service: serviceSlug(service, locale) });
  const slot = serviceSlot(service.slug);
  const image = hasImage(slot) ? absoluteOgImage(ogImagePath(slot)) : undefined;
  const metaTitle = seo ? tx(seo.title, locale) : name;
  const metaDescription = seo ? tx(seo.description, locale) : description;
  const jsonLd = graph([
    webPageNode({ url, name: metaTitle, description: metaDescription, locale, image }),
    serviceOfferNode({
      serviceSlug: service.slug,
      serviceName: name,
      description,
      price: service.initialPrice,
      locale,
      url,
      image,
    }),
    ...(faqEntries.length > 0 ? [faqNode(faqEntries)] : []),
    breadcrumbNode([
      { name: labels.breadcrumbHome, url: absoluteUrl(locale, '/') },
      { name: labels.breadcrumbServices, url: absoluteUrl(locale, '/services') },
      { name, url },
    ]),
  ]);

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
              <h1 id="service-heading" className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-brand-dark sm:text-6xl">
                {name} <span className="text-brand-muted">{labels.inPortugal}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-dark">
                {landing ? tx(landing.promise, locale) : description}
              </p>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-brand-muted">{description}</p>

              <CtaPair locale={locale} context="hero" service={service} className="mt-8" />
              <TrustList items={labels.trust} label={labels.trustLabel} />
            </FadeIn>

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
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-brand-muted">{labels.filming}</dt>
                  <dd className="text-right font-semibold">{formatDuration(service.durationMinutes, locale)}</dd>
                </div>
                {output && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-sm text-brand-muted">{labels.output}</dt>
                    <dd className="text-right font-semibold">{output}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-brand-muted">{labels.delivery}</dt>
                  <dd className="text-right font-semibold">{formatDelivery(service.deliveryHours, locale)}</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-brand-muted">{labels.fromNote}</p>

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

      {extra?.notes && (
        <section aria-labelledby="service-rules-heading" className="mx-auto max-w-[92rem] px-6 pb-12">
          <div className="tile p-6 sm:p-8">
            <h2 id="service-rules-heading" className="font-display text-2xl font-bold text-brand-dark sm:text-3xl">
              {tx(extra.notes.heading, locale)}
            </h2>
            <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:gap-10">
              {tx(extra.notes.paragraphs, locale).map((p) => (
                <p key={p} className="leading-relaxed text-brand-dark">{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Combine with a photo session */}
      {extra && combineWith.length > 0 && (
        <section aria-labelledby="service-combine-heading" className="bg-brand-sand py-16">
          <div className="mx-auto max-w-[92rem] px-6">
            <FadeIn>
              <p className="eyebrow">{labels.combineEyebrow}</p>
              <h2 id="service-combine-heading" className="font-display mt-4 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                {tx(extra.combine.heading, locale)}
              </h2>
              <p className="mt-3 max-w-2xl text-base text-brand-muted">{tx(extra.combine.text, locale)}</p>
            </FadeIn>
            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {combineWith.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s, locale)}
                    className="group flex items-center justify-between rounded-card-sm border border-brand-rule bg-brand-tile px-5 py-5 transition-all hover:border-brand-orange/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange-deep"
                  >
                    <span>
                      <span className="block font-display text-lg font-semibold text-brand-dark">{tx(s.name, locale)}</span>
                      <span className="block text-xs text-brand-muted">
                        {labels.fromShort} {formatPrice(s.initialPrice, locale)}
                      </span>
                    </span>
                    <span className="text-brand-muted transition-colors group-hover:text-brand-orange-deep" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq headingId="service-faq-heading" title={labels.faqTitle} entries={faqEntries} />

      {otherVideo.length > 0 && (
        <nav aria-labelledby="service-video-heading" className="mx-auto max-w-[92rem] px-6 pt-[var(--space-band)]">
          <h2 id="service-video-heading" className="font-display text-2xl font-bold text-brand-dark">
            {labels.otherVideoTitle}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {otherVideo.map((s) => (
              <li key={s.slug}>
                <Link
                  href={serviceHref(s, locale)}
                  className="link-ruled inline-flex items-center gap-2 text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-deep"
                >
                  {tx(s.name, locale)}
                  <span className="text-sm text-brand-muted">
                    {labels.fromShort} {formatPrice(s.initialPrice, locale)}
                  </span>
                  <ArrowIcon className="h-3 w-3" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <CtaBand
        headingId="service-cta-heading"
        heading={labels.ctaHeading}
        text={labels.ctaText}
        locale={locale}
        context="service-final"
        service={service}
      />

      {seo && (
        <SeoProse
          headingId="service-seo-heading"
          eyebrow={labels.seoEyebrow}
          heading={tx(seo.heading, locale)}
          paragraphs={tx(seo.paragraphs, locale)}
          facts={[
            { label: labels.from, value: price },
            { label: labels.filming, value: formatDuration(service.durationMinutes, locale) },
            { label: labels.delivery, value: formatDelivery(service.deliveryHours, locale) },
          ]}
        />
      )}
    </main>
  );
}
