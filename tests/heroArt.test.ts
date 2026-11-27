// Hero card illustrations: every hero gets an original graphic-novel illustration drawn in code —
// never a photo, a downloaded image or an external file.

import React, { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { HEROES } from '../shared/data/heroes';
import { getCatalog } from '../shared/catalog';
import { auditCardImages } from '../shared/imageManifest';
import { ComicHeroArt, comicLook, LOOKS } from '../src/components/comicHeroArt';

(globalThis as { React?: typeof React }).React = React;
const render = (...cards: typeof HEROES) => renderToStaticMarkup(createElement('div', null, ...cards.map((card) => createElement(ComicHeroArt, { card, key: card.id }))));

describe('hero illustrations', () => {
  it('has a hand-specified look for every Marvel-inspired hero and a generated one for every invented hero', () => {
    const marvel = HEROES.filter((h) => h.pack !== 'original');
    const invented = HEROES.filter((h) => h.pack === 'original');
    expect(marvel.length).toBe(64);
    expect(marvel.filter((h) => !LOOKS[h.name]).map((h) => h.name)).toEqual([]);
    expect(invented.filter((h) => LOOKS[h.name]).map((h) => h.name)).toEqual([]);
    expect(Object.keys(LOOKS).sort()).toEqual(marvel.map((h) => h.name).sort());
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
      expect(svg, h.name).toContain(`data-look="${h.pack === 'original' ? 'generated' : 'roster'}"`);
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

  it('keeps hero cards free of bundled or imported images', () => {
    const heroes = getCatalog('avengers');
    expect(heroes.every((c) => c.image === undefined)).toBe(true);
    expect(auditCardImages(heroes)).toMatchObject({ imported: 0, verified: 0, fallback: heroes.length });
  });
});
