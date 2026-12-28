import {
  SERVICES,
  getServiceById,
  publishedCities,
  publishedServices,
  serviceSlug,
  serviceExistsIn,
  trustStats,
} from '@/lib/catalog';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { REVIEWS } from '@/lib/data/reviews';
import { absoluteUrl } from '@/lib/urls';
import { LOCALES, DEFAULT_LOCALE, tx, type Locale } from '@/lib/locales';
import { pathnames, type AppPathname } from '@/i18n/pathnames';

// Generated at build time, like the sitemap it sits beside. The two describe
// the same catalogue and must not be able to drift apart by an hour.
export const dynamic = 'force-static';

/**
 * /llms.txt — a plain-text index for AI answer engines.
 *
 * Built from the catalogue and the routing table rather than from literals, so
 * it cannot describe URLs the site does not serve. That matters more here than
 * elsewhere: this file exists to be believed without being crawled.
 */
export function GET(): Response {
  const lines: string[] = [];
  const cities = publishedCities();
  const services = publishedServices();
  const minPrice = Math.min(...SERVICES.map((s) => s.initialPrice));

  const push = (s = '') => lines.push(s);

  push(`# ${SITE_NAME}`);
  push();
  push(
    `> ${SITE_NAME} connects travellers, couples, families and businesses with vetted local ` +
      `photographers across ${cities.length} cities and destinations in Portugal. Fixed prices from ` +
      `€${minPrice}, agreed before booking. Private online gallery, delivered in 48–72 hours for most sessions.`,
  );
  push();

  push('## Languages');
  push(`- English is the default and is served without a prefix: ${SITE_URL}/services`);
  push(`- Portuguese is served under /pt with translated segments: ${absoluteUrl('pt', '/services')}`);
  push(
    '- The two are not mirror images. Some services are offered in one language only, because ' +
      'the audiences differ: English covers inbound destination work, Portuguese covers domestic ' +
      'life events. A page that exists in one language emits no alternate for the other.',
  );
  push();

  push('## Primary hubs');
  const hubs: (readonly [AppPathname, string])[] = [
    ['/', 'overview, how it works, featured cities and services'],
    ['/services', `${trustStats('en').sessionTypes} session types in English, ${trustStats('pt').sessionTypes} in Portuguese`],
    ['/cities', `all ${cities.length} cities and destinations`],
    ['/pricing', 'fixed prices for every service'],
    ['/portfolio', 'sample work, filterable by category'],
    ['/blog', 'guides on locations, seasons, permits and planning'],
    ['/about', 'how the network is vetted and how booking works'],
    ['/contact', 'enquiries'],
    ['/book', 'the booking form'],
    ['/services/christmas-proposal', 'Christmas and New Year proposal photography in Lisbon, Sintra and Porto'],
    ['/gift-card', 'gift cards for a couple, family or proposal session'],
  ];
  // /reviews is noindex and outside the sitemap until real reviews exist, so
  // it is only listed once there is something on it to describe.
  if (REVIEWS.length > 0) hubs.splice(5, 0, ['/reviews', 'client reviews and the aggregate rating']);
  for (const [route, note] of hubs) {
    push(`- [${route}](${absoluteUrl(DEFAULT_LOCALE, route)}): ${note}`);
  }
  push();

  push('## Cities');
  for (const city of cities) {
    const top = city.topServices
      .map((id) => getServiceById(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s) && serviceExistsIn(s!, 'en'))
      .slice(0, 4)
      .map((s) => tx(s.name, 'en'))
      .join(', ');
    const spot = city.spots[0]?.name;
    const url = absoluteUrl('en', '/cities/[city]', { city: city.slug });
    push(
      `- [${city.name}](${url}) — ${tx(city.region, 'en')}.` +
        (top ? ` Top: ${top}.` : '') +
        (spot ? ` Key location: ${spot}.` : ''),
    );
  }
  push();

  push('## Services');
  for (const service of services) {
    const only = LOCALES.filter((l) => serviceExistsIn(service, l));
    const scope = only.length === LOCALES.length ? '' : ` (${only.join(', ')} only)`;
    const locale = only.includes('en') ? 'en' : only[0];
    const url = absoluteUrl(locale, '/services/[service]', { service: serviceSlug(service, locale) });
    push(`- [${tx(service.name, locale)}](${url}) — from €${service.initialPrice}${scope}`);
  }
  push();

  push('## URL patterns');
  // Built from the route table rather than through absoluteUrl: these are
  // illustrative patterns, and percent-encoding the braces would make them
  // unreadable as patterns.
  const pattern = (route: AppPathname, locale: Locale) => {
    const path = pathnames[route][locale];
    const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
    return `${SITE_URL}${prefix}${path}`;
  };
  for (const [label, route] of [
    ['City', '/cities/[city]'],
    ['Service', '/services/[service]'],
    ['Service in a city', '/services/[service]/[city]'],
  ] as const) {
    push(`- ${label}: ${pattern(route, 'en')} · ${pattern(route, 'pt')}`);
  }
  /*
   * Spelled from the route table rather than typed, because the typed version
   * was still the previous site's: `/services/wedding/paris` against
   * `/fr/photographe/mariage/paris`, on a Portuguese site with no Paris and no
   * /fr. This file is served to AI crawlers, so it was the one place the old
   * country was being published rather than merely remembered in a comment.
   */
  push(
    `- Service slugs are translated. ${absoluteUrl('en', '/services/[service]/[city]', {
      service: 'wedding',
      city: 'lisboa',
    })} and ${absoluteUrl('pt', '/services/[service]/[city]', {
      service: 'wedding',
      city: 'lisboa',
    })} are the same page; city slugs are identical in both.`,
  );
  push(
    '- Every service and place combination carries copy written for it, in both languages. ' +
      'Only the pages listed in /sitemap.xml are intended for indexing.',
  );
  push();

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
