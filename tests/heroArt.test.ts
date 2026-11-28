// Hero card art: Marvel-inspired heroes show a credited real-life costume (cosplay) photo from
// Wikimedia Commons; the drawn illustration is the fallback and the art of every invented hero.

import React, { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { HEROES } from '../shared/data/heroes';
import { getCatalog } from '../shared/catalog';
import fs from 'node:fs';
import { auditCardImages, cardImageRecord } from '../shared/imageManifest';
import { HERO_PHOTOS } from '../shared/data/heroPhotos';
import { slug } from '../shared/util';
import { ComicHeroArt, comicLook, LOOKS } from '../src/components/comicHeroArt';

(globalThis as { React?: typeof React }).React = React;
const render = (...cards: typeof HEROES) => renderToStaticMarkup(createElement('div', null, ...cards.map((card) => createElement(ComicHeroArt, { card, key: card.id }))));

describe('hero illustrations', () => {
  it('gives every Marvel-inspired hero a costume photo or a hand-specified look, and every invented hero a generated one', () => {
    const marvel = HEROES.filter((h) => h.pack !== 'original');
    const invented = HEROES.filter((h) => h.pack === 'original');
    expect(marvel.length).toBeGreaterThanOrEqual(64);
    expect(marvel.filter((h) => !LOOKS[h.name] && !HERO_PHOTOS[slug(h.name)]).map((h) => h.name)).toEqual([]);
    expect(invented.filter((h) => LOOKS[h.name]).map((h) => h.name)).toEqual([]);
    const names = new Set(marvel.map((h) => h.name));
    expect(Object.keys(LOOKS).filter((n) => !names.has(n))).toEqual([]);
    const hex = /^#[0-9a-f]{6}$/i;
    for (const h of HEROES) {
      const look = comicLook(h);
      expect(look.bg, h.name).toMatch(hex);
      expect(look.suit, h.name).toMatch(hex);
      expect(comicLook(h)).toEqual(look); // deterministic
    }
    // Invented heroes never borrow Captain America's red-white-blue star shield.
    expect(comicLook(HEROES.find((h) => h.name === 'Captain America')!).prop).toBe('shield');
  });

  it('draws every hero as self-contained vector art: no photos, downloads or external files', () => {
    for (const h of HEROES) {
      const svg = render(h);
      expect(svg, h.name).toContain('class="comic-art"');
      expect(svg, h.name).toContain(`data-look="${LOOKS[h.name] ? 'roster' : 'generated'}"`);
      // (The SVG namespace attribute is the only URL allowed: it names the format, it loads nothing.)
      expect(svg.replace(/ xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, ''), h.name).not.toMatch(/<image|<img|https?:\/\/|\.jpe?g|\.png|\.webp|hero-portraits/);
      expect(svg.length, h.name).toBeGreaterThan(4000); // a full illustration, not an empty placeholder
    }
  });

  it('gives every card its own ids, so many cards can share a page', () => {
    const svg = render(...HEROES.slice(0, 12));
    const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(100);
    expect(new Set(ids).size).toBe(ids.length);
    // Every internal reference points at an id in the same document.
    for (const ref of [...svg.matchAll(/(?:url\(#|href="#)([^)"]+)/g)].map((m) => m[1])) expect(ids, ref).toContain(ref);
  });

  it('shows a credited, freely licensed costume photo on Marvel-inspired hero cards only', () => {
    const heroes = getCatalog('avengers');
    const photos = Object.values(HERO_PHOTOS);
    expect(photos.length).toBeGreaterThanOrEqual(55);
    for (const c of heroes) {
      const p = HERO_PHOTOS[slug(c.name)];
      if (c.pack === 'original') { expect(c.image, c.name).toBeUndefined(); continue; }
      if (!p) { expect(c.image, c.name).toBeUndefined(); continue; }
      expect(c.image).toBe(`/hero-photos/${p.file}`);
      const rec = cardImageRecord(c);
      expect(rec, c.name).toMatchObject({ kind: 'bundled-licensed', verified: true, source: 'Wikimedia Commons' });
      expect(p.license).toMatch(/^(CC0|CC BY|Public domain)/i);
      expect(p.artist.length, c.name).toBeGreaterThan(1);
      expect(p.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(fs.statSync(`public/hero-photos/${p.file}`).size, c.name).toBeGreaterThan(5000);
    }
    // Every shipped photo is credited, and nothing else is shipped.
    expect(fs.readdirSync('public/hero-photos').sort()).toEqual(photos.map((p) => p.file).sort());
    expect(auditCardImages(heroes)).toMatchObject({ verified: photos.length, missingAttribution: 0, fallback: heroes.length - photos.length });
  });
});
