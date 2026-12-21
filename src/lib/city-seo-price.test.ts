import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CITY_SEO } from './data/city-seo';
import { publishedServices, serviceExistsIn, serviceSoldIn } from './catalog';
import { LOCALES } from './locales';

// A price written into a city title must be the lowest price sold there, so a
// change in services.ts cannot leave a search result promising an old figure.
test('every price in a city title is the lowest session price in that city', () => {
  for (const [city, seo] of Object.entries(CITY_SEO)) {
    for (const locale of LOCALES) {
      const title = seo.title[locale] ?? '';
      const match = title.match(/€\s?([\d.,]+)|([\d.,]+)\s?€/);
      if (!match) continue;
      const quoted = Number((match[1] ?? match[2]).replace(/[.,]/g, ''));
      const prices = publishedServices()
        .filter((s) => serviceExistsIn(s, locale) && serviceSoldIn(s, city))
        .map((s) => s.initialPrice);
      assert.equal(quoted, Math.min(...prices), `${city} ${locale}: "${title}"`);
    }
  }
});
