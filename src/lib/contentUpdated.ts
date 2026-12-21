/**
 * When each page's content last changed, for the sitemap's `<lastmod>`.
 *
 * The drip schedule (publishSchedule.ts) only knows when a page first went
 * live, and every page outside the schedule falls back to the launch date. That
 * made 326 of 525 sitemap rows claim 2026-09-14, including pages published in
 * November and pages whose prices changed in December. Google only trusts
 * `<lastmod>` when it is consistently accurate, so a false one stops it
 * signalling new and changed pages at all.
 *
 * Dates are written here rather than read from `git log` at build time because
 * the build may run on a shallow clone, where every file would appear to have
 * changed on the day of the deploy. Each date is the day of the commit that
 * changed what a reader sees on the page.
 *
 * When you change a page's copy, prices, title or links, add or move its date
 * here. Do not bump a date for a change a reader cannot see (refactors, styles,
 * tracking): a lastmod that moves without the content is the one Google learns
 * to ignore.
 */

/** Every page that shows a session price changed on this day (PR #13). */
export const PRICES_UPDATED = '2026-12-03';

/** Every service × city page got its own copy on this day. */
export const LEAF_COPY_UPDATED = '2026-10-13';

/** Service hubs, keyed by `Service.slug`. Their leaves do not inherit it: see LEAF_UPDATED. */
export const SERVICE_UPDATED: Readonly<Record<string, string>> = {
  // Opened in English as /services/model-portfolio (PR #8).
  'book-de-modelo': '2026-11-17',
  // Video services added (EN + PT).
  'reels-video': '2026-12-10',
  'wedding-film': '2026-12-10',
  'drone-video': '2026-12-10',
  'brand-film': '2026-12-10',
  // Links the elopement page.
  wedding: '2026-12-21',
};

/** City hubs, keyed by `City.slug`: title or in-copy link changes. */
export const CITY_UPDATED: Readonly<Record<string, string>> = {
  lisboa: '2026-10-26',
  evora: '2026-11-16',
  sintra: '2026-11-02',
  braga: '2026-12-07',
  coimbra: '2026-12-14',
  madeira: '2026-12-21',
};

/** Leaves, keyed `service/city`, where the copy itself changed after LEAF_COPY_UPDATED. */
export const LEAF_UPDATED: Readonly<Record<string, string>> = {
  'book-de-modelo/lisboa': '2026-11-17',
};

/**
 * Static pages, by route, when their own copy changed. Hubs that list other
 * pages (/, /services, /cities, /blog, /pricing) also take the latest date of
 * what they list, in the sitemap generator.
 */
export const PAGE_UPDATED: Readonly<Record<string, string>> = {
  // Links the price guide (PR #17); /pricing also takes the services' dates.
  '/pricing': '2026-12-14',
  '/services': '2026-12-21',
  '/portfolio': '2026-09-22',
  '/reviews': '2026-10-18',
  '/about': '2026-12-10',
  '/contact': '2026-11-23',
  '/book': '2026-11-14',
  '/services/christmas-proposal': '2026-11-18',
  '/gift-card': '2026-11-18',
  '/photographers': '2026-09-14',
};

/** UTC midnight of a YYYY-MM-DD date. */
export function utcDate(ymd: string): Date {
  return new Date(`${ymd}T00:00:00Z`);
}

/**
 * The latest of the given dates, never later than `now`: a lastmod in the
 * future is invalid, and one that only says "today" on every build is noise.
 */
export function latestOf(dates: ReadonlyArray<Date | string | undefined>, now: Date = new Date()): Date {
  let latest = 0;
  for (const d of dates) {
    if (d === undefined) continue;
    const ms = (typeof d === 'string' ? utcDate(d) : d).getTime();
    if (!Number.isNaN(ms) && ms > latest) latest = ms;
  }
  return new Date(Math.min(latest, now.getTime()));
}
