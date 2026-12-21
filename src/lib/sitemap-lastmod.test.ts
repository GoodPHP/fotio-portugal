import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildEntries } from '../../scripts/generate-sitemap';
import { BLOG_POSTS } from './catalog';
import { PRICES_UPDATED, latestOf } from './contentUpdated';

const NOW = new Date('2026-12-21T12:00:00Z');
const ymd = (d: Date) => d.toISOString().slice(0, 10);
const entries = buildEntries(NOW);

test('no lastmod is in the future', () => {
  for (const e of entries) assert.ok(e.lastModified.getTime() <= NOW.getTime(), `${e.route} ${ymd(e.lastModified)}`);
});

test('every article lastmod is at least its last revision', () => {
  for (const post of BLOG_POSTS) {
    const rows = entries.filter((e) => e.route === '/blog/[slug]' && e.params?.slug === post.slug);
    for (const row of rows) {
      assert.ok(ymd(row.lastModified) >= (post.updated ?? post.date), `${post.slug}: ${ymd(row.lastModified)}`);
    }
  }
});

test('pages that show prices are no older than the last price change', () => {
  const priced = entries.filter((e) =>
    ['/services/[service]', '/services/[service]/[city]', '/cities/[city]', '/pricing', '/'].includes(e.route),
  );
  assert.ok(priced.length > 0);
  for (const e of priced) assert.ok(ymd(e.lastModified) >= PRICES_UPDATED, `${e.route} ${JSON.stringify(e.params)}`);
});

test('model portfolio and video services carry the day they changed', () => {
  const service = (slug: string) =>
    entries.find((e) => e.route === '/services/[service]' && e.params?.service === slug && e.locale === 'en');
  assert.ok(ymd(service('model-portfolio')!.lastModified) >= '2026-11-17');
  assert.equal(ymd(service('wedding-film')!.lastModified) >= '2026-12-10', true);
});

test('no service, city or leaf page still claims launch day', () => {
  const stale = entries.filter((e) => ymd(e.lastModified) === '2026-09-14' && e.route.includes('[') && e.route !== '/blog/[slug]');
  assert.deepEqual(stale.map((e) => `${e.route} ${JSON.stringify(e.params)}`), []);
});

test('latestOf never returns a date after now', () => {
  assert.equal(ymd(latestOf(['2027-05-01', '2026-01-01'], NOW)), '2026-12-21');
  assert.equal(ymd(latestOf(['2026-01-01', undefined, '2026-03-02'], NOW)), '2026-03-02');
});
