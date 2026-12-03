import type { ArticleLocale } from '../types';

/*
 * Every price, duration, photo count and delivery time here is read from
 * `src/lib/data/services.ts` and the pricing page. Nothing about other
 * photographers' rates: we have no data on them and do not guess.
 */
export const en: ArticleLocale = {
  title: 'How Much Does a Photographer Cost in Portugal',
  summary:
    'Photographer prices in Portugal: €270 for a 30-minute session with 15–20 edited photos, €1,900 for a wedding day, and what moves the price in between.',
  coverAlt: 'A family photographed on a session in Portugal',
  section: 'Prices',
  body: `> **Short answer:** on this site, a 30-minute session with 15–20 edited photographs starts at €270: couples, families, portraits, holidays, headshots and property all start there. A proposal starts at €350, because the photographer scouts the spot and works hidden until the question is asked. Longer formats cost more because they take longer: €390 for personal branding, €450 for restaurant and food, €1,200 for an elopement, €1,900 for a wedding day and €2,600 for a destination wedding. The price is confirmed in writing before you book.

"How much does a photographer cost?" usually gets the answer "it depends", which is true and not useful. This guide puts our own published prices side by side, explains what each one includes, and lists what makes a quote go up, so you can compare like with like whoever you book. It does not quote other photographers' rates: we do not have reliable figures for them, and an average invented for an article would not help you.

## The short sessions: from €270

Most of what people book in Portugal is a short session: a couple on a viewpoint, a family on a beach, a holiday portrait. These start at the same price, because they take the same time. A proposal costs a little more: the same half hour, plus the planning that keeps the photographer out of sight until the ring comes out.

| Session | From | Time | Edited photos |
| --- | --- | --- | --- |
| [Couple](/services/couple), [family](/services/family) | €270 | 30 min | 15–20 |
| [Holiday](/services/vacation), [honeymoon](/services/honeymoon) | €270 | 30 min | 15–20 |
| [Portrait](/services/portrait), [maternity](/services/maternity), [newborn](/services/newborn) | €270 | 30 min | 15–20 |
| [Corporate headshots](/services/headshots), [model portfolio](/services/book-de-modelo) | €270 | 30 min | 15–20 |
| [Property and Alojamento Local](/services/real-estate) | €270 | 30 min | 15–20 |
| [Proposal](/services/proposal) | €350 | 30 min | 15–20 |

Delivery runs from 24 hours for property and remote-work headshots to 48–72 hours for most portraits; each service page states its own.

## The longer formats

| Session | From | Time | Edited photos | Gallery within |
| --- | --- | --- | --- | --- |
| [Personal branding](/services/personal-brand) | €390 | 2 h 30 | 60 | 72 hours |
| [Restaurant and food](/services/food) | €450 | 3 h | 30 | 72 hours |
| [Elopement](/services/elopement) | €1,200 | 5 h | 200 | 2 weeks |
| [Wedding](/services/wedding) | €1,900 | 10 h | 400 | 3 weeks |
| [Destination wedding](/services/destination-wedding) | €2,600 | 12 h, plus a scouting visit the day before | 500 | 3 weeks |

The jump from a portrait to a wedding is not a different rate for the same work. A wedding day is ten hours on site instead of half an hour, and four hundred finished photographs instead of twenty.

## What the starting price includes

- The photographer's time on the session.
- Selecting and colour-correcting the photographs, in the number stated for that service.
- A private gallery in full resolution, with a licence to print and post.
- Travel inside the area you booked; the towns covered from each place are listed on its page.

There is no per-photo charge, no retouching sold separately afterwards and nothing to pay to ask for a quote.

## What makes the price go up

Time and scope, each quoted before you book:

- **A longer session:** 60 or 90 minutes instead of 30.
- **A second photographer.**
- **Express delivery** within 24 hours.
- **Commercial use:** advertising a property or a business is written into the quote, so say where the photographs will appear.

If the weather turns, the session moves to another day at no cost.

## How to compare quotes

Whoever you ask, the useful comparison is not the headline number but what it buys. Ask each photographer the same four questions:

1. How long is the photographer actually with us?
2. How many edited photographs do we receive, as a number rather than "a selection"?
3. How soon is the gallery delivered, and at what resolution?
4. What is charged on top: travel, extra photos, prints, a second photographer?

Two quotes with the same price can differ by an hour of shooting or a hundred photographs. Two quotes with different prices can turn out to be the same once travel and extra images are counted.

## Next step

All starting prices are on the [pricing](/pricing) page. Pick a session and a place and you will get the confirmed price in writing; you can [book](/book) once you have a date.`,
  faqs: [
    {
      question: 'How much is a 30-minute photoshoot in Portugal?',
      answer:
        'On this site, €270 for 30 minutes and 15–20 edited photographs, for couples, families, portraits, holidays, headshots and property; a proposal starts at €350. The price is confirmed in writing before you book.',
    },
    {
      question: 'How much does a wedding photographer cost in Portugal?',
      answer:
        'Our wedding coverage starts at €1,900 for ten hours and 400 edited photographs, delivered within three weeks. An elopement starts at €1,200 for five hours; a destination wedding at €2,600 for twelve hours plus a scouting visit the day before.',
    },
    {
      question: 'Is travel included?',
      answer:
        'Travel inside the area you booked is included. The towns covered from each place are listed on that place’s page.',
    },
    {
      question: 'Do I pay extra for more photos?',
      answer:
        'No. The number of edited photographs is stated for each service and there is no per-image charge. A longer session, a second photographer or express delivery are options quoted before you book.',
    },
  ],
};
