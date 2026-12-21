/**
 * Build-time sitemap generator.
 *
 * Emits a plain static `public/sitemap.xml` (served verbatim by the CDN at
 * `<origin>/sitemap.xml`) instead of a Next.js dynamic/ISR metadata
 * route. A flat static file removes every moving part Google's fetcher can trip
 * on: no edge function, no on-demand revalidation, no `Vary` negotiation —
 * just `200 application/xml`.
 *
 * Format is deliberately minimal — the most universally accepted shape: one
 * `<url>` per localized canonical URL (every locale variant is a first-class
 * `<loc>` entry), carrying only `<loc>` + `<lastmod>`. Embedded `xhtml:link`
 * hreflang is intentionally omitted: every page already emits reciprocal
 * hreflang + canonical in its `<head>` via src/lib/seo.ts, so duplicating it
 * here adds nothing Google reads. `<changefreq>`/`<priority>` are dropped too
 * (Google ignores both).
 *
 * Reuses the same data + drip-publish + URL helpers the app uses. Runs on every
 * deploy via the `build` script. NOTE: because it is build-time, drip-published
 * pages enter the sitemap at the next build/deploy.
 *
 * Drip gating mirrors the app: it honours ROLLOUT_ENABLED / ROLLOUT_START /
 * ROLLOUT_WINDOW_DAYS and is active when NODE_ENV=production (as on Vercel).
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  publishedServices,
  publishedCities,
  publishedBlogPosts,
  publishedIndexableLeaves,
  getServiceById,
  serviceSlug,
  serviceExistsIn,
  PHOTOGRAPHERS,
  REVIEWS,
} from '../src/lib/catalog';
import { LOCALES, type Locale } from '../src/lib/locales';
import { absoluteUrl } from '../src/lib/urls';
import type { AppPathname, RouteParams } from '../src/i18n/pathnames';
import {
  servicePublishDate,
  cityPublishDate,
  blogPublishDate,
  leafPublishDate,
  latestPublishDate,
} from '../src/lib/publishSchedule';
import {
  PRICES_UPDATED,
  LEAF_COPY_UPDATED,
  SERVICE_UPDATED,
  CITY_UPDATED,
  LEAF_UPDATED,
  PAGE_UPDATED,
  latestOf,
} from '../src/lib/contentUpdated';

/**
 * One sitemap row. Locale-bearing, because a service offered in only one
 * language must not appear under the other, and because translated slugs mean
 * the params differ per locale.
 */
export interface Entry {
  locale: Locale;
  route: AppPathname;
  params?: RouteParams;
  lastModified: Date;
}

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const STATIC_ROUTES: AppPathname[] = [
  '/',
  '/services',
  '/cities',
  '/pricing',
  '/portfolio',
  '/reviews',
  '/about',
  '/contact',
  '/blog',
  '/book',
  '/services/christmas-proposal',
  '/gift-card',
];

/** Latest lastmod among entries of the given routes, or `fallback` if none. */
function latestAmong(entries: Entry[], routes: AppPathname[], fallback: Date, now: Date): Date {
  const dates = entries.filter((e) => routes.includes(e.route)).map((e) => e.lastModified);
  return dates.length > 0 ? latestOf(dates, now) : fallback;
}

/**
 * `<lastmod>` is when the page's content last changed (contentUpdated.ts), and
 * never earlier than the day it was published, nor later than now. Hubs that
 * list other pages take the latest lastmod of what they list.
 */
export function buildEntries(now: Date = new Date()): Entry[] {
  const launch = latestPublishDate(now);
  const entries: Entry[] = [];

  for (const locale of LOCALES) {
    const content: Entry[] = [];

    for (const service of publishedServices()) {
      if (!serviceExistsIn(service, locale)) continue;
      content.push({
        locale,
        route: '/services/[service]',
        params: { service: serviceSlug(service, locale) },
        lastModified: latestOf(
          [servicePublishDate(service.slug, now), PRICES_UPDATED, SERVICE_UPDATED[service.slug]],
          now,
        ),
      });
    }

    for (const city of publishedCities()) {
      content.push({
        locale,
        route: '/cities/[city]',
        params: { city: city.slug },
        lastModified: latestOf([cityPublishDate(city.slug, now), PRICES_UPDATED, CITY_UPDATED[city.slug]], now),
      });
    }

    for (const post of publishedBlogPosts()) {
      content.push({
        locale,
        route: '/blog/[slug]',
        params: { slug: post.slug },
        lastModified: latestOf([blogPublishDate(post.slug, now), post.date, post.updated], now),
      });
    }

    // Photographer profiles exist only once there are real photographers, and
    // the index 404s until then; neither is listed before it exists.
    if (PHOTOGRAPHERS.length > 0) {
      const lastModified = latestOf([PAGE_UPDATED['/photographers']], now);
      content.push({ locale, route: '/photographers', lastModified });
      for (const photographer of PHOTOGRAPHERS) {
        content.push({
          locale,
          route: '/photographers/[slug]',
          params: { slug: photographer.slug },
          lastModified,
        });
      }
    }

    // Leaves with authored copy only. One without renders from the template
    // as noindex, and a sitemap entry for a noindex page is a contradiction
    // Google reports back. `check-leaf-copy.ts` fails the build before that
    // can happen, so in practice this is every leaf.
    for (const { serviceId, city } of publishedIndexableLeaves(locale)) {
      const entity = getServiceById(serviceId);
      if (!entity) continue;
      content.push({
        locale,
        route: '/services/[service]/[city]',
        params: { service: serviceSlug(entity, locale), city },
        lastModified: latestOf(
          [
            leafPublishDate(serviceId, city, now),
            LEAF_COPY_UPDATED,
            PRICES_UPDATED,
            LEAF_UPDATED[`${serviceId}/${city}`],
          ],
          now,
        ),
      });
    }

    const services = latestAmong(content, ['/services/[service]', '/services/[service]/[city]'], launch, now);
    const cities = latestAmong(content, ['/cities/[city]'], launch, now);
    const blog = latestAmong(content, ['/blog/[slug]'], launch, now);
    const hubDate: Partial<Record<AppPathname, Date>> = {
      '/services': services,
      '/cities': cities,
      '/blog': blog,
      '/pricing': latestOf([services, PAGE_UPDATED['/pricing']], now),
      // The home page links to services, cities and the latest articles.
      '/': latestOf([services, cities, blog], now),
    };

    for (const route of STATIC_ROUTES) {
      // Noindex while it has nothing on it; see the reviews page's metadata.
      if (route === '/reviews' && REVIEWS.length === 0) continue;
      const lastModified = hubDate[route] ?? latestOf([launch, PAGE_UPDATED[route]], now);
      entries.push({ locale, route, lastModified });
    }
    entries.push(...content);
  }

  return entries;
}

/**
 * One `<url>` block per locale variant of a route, so every localized canonical
 * URL is a first-class sitemap entry. Carries only `<loc>` + `<lastmod>`.
 */
function renderUrls(entry: Entry): string {
  return [
    '<url>',
    `<loc>${esc(absoluteUrl(entry.locale, entry.route, entry.params))}</loc>`,
    // Date-only W3C format — matches Google's documented examples (no milliseconds).
    `<lastmod>${ymd(entry.lastModified)}</lastmod>`,
    '</url>',
  ].join('\n');
}

/** W3C date-only (YYYY-MM-DD), the most universally accepted `<lastmod>` form. */
function ymd(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function renderSitemap(entries: Entry[]): string {
  const body = entries.map(renderUrls).join('\n');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    body,
    '</urlset>',
    '',
  ].join('\n');
}

function main(): void {
  const entries = buildEntries();
  const outDir = join(process.cwd(), 'public');
  mkdirSync(outDir, { recursive: true });

  writeFileSync(join(outDir, 'sitemap.xml'), renderSitemap(entries), 'utf8');

  // Entries are already locale-bearing — one row is one URL.
  const perLocale = LOCALES.map(
    (locale) => `${locale} ${entries.filter((e) => e.locale === locale).length}`,
  ).join(', ');
  console.log(`[sitemap] wrote ${entries.length} URLs (${perLocale}) → public/sitemap.xml`);
}

// Run when executed (`tsx scripts/generate-sitemap.ts`), not when a test imports it.
if (process.argv[1]?.endsWith('generate-sitemap.ts')) main();
