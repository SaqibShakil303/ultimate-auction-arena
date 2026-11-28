// Downloads the real-life costume photo shown on each Marvel-inspired hero card and records who to credit.
//
//   npx tsx scripts/fetch-hero-photos.ts            (re-uses photos already downloaded)
//   npx tsx scripts/fetch-hero-photos.ts --refresh  (download everything again)
//
// Film stills and comic artwork are owned by their studio and publisher, so they are never used.
// Each hero card instead shows a real photo of a fan in that hero's costume (cosplay), taken at a
// comic convention and published on Wikimedia Commons under a free licence:
//   1. The photo is the hand-picked Commons file in PHOTOS below (one per hero, checked by eye).
//   2. Only CC BY / BY-SA / CC0 / public-domain files are accepted, checked again on every run.
//   3. A copy at most 640 px tall goes to public/hero-photos/, and the photographer + licence to
//      shared/data/heroPhotos.ts. Every card that shows the photo credits it.
// Heroes without a suitable free photo, and the invented "Original Heroes" pack, keep their
// original illustrated artwork.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { slug } from '../shared/util';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(root, 'public', 'hero-photos');
const UA = 'UltimateAuctionArena/1.0 (fan-made party game; image credit lookup)';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const refresh = process.argv.includes('--refresh');
const MAX_H = 640;

/** hero → [Commons file name, CSS object-position that keeps the costume in frame]. */
export const PHOTOS: Record<string, [string, string?]> = {
  "Iron Man": ["19.02.2023 - Enquanto Isso da Sala de Justiça (Domingo de Carnaval) (52698989114).jpg"],
  "Thor": ["Cosplay of Thor (Marvel) at Made in Asia 2022 (52104540946).jpg"],
  "Hulk": ["Enquanto Isso na Sala da Justiça (6909875435) (2).jpg"],
  "Captain America": ["Captain America cosplayer 2026.jpg"],
  "Black Widow": ["Cosplay of Black Widow at Brussels Comic Con 2019 (32517265627).jpg"],
  "Hawkeye": ["Phoenix Comicon 2011 Hawkeye from the Avengers.jpg"],
  "Doctor Strange": ["Doctor Strange C2E2 2016 (25904104081).jpg"],
  "Scarlet Witch": ["Comikaze Expo 2011 - Scarlet Witch (6325366168).jpg", "50% 30%"],
  "Spider-Man": ["CapriConA.jpg"],
  "Black Panther": ["Big Apple Comic Con 2016 - Black Panther - Cosplay.jpg"],
  "Ant-Man": ["Ant-Man cosplay.jpg"],
  "Wasp": ["Cosplay of the Wasp from Marvel Comics at Made in Asia 2023.jpg"],
  "Vision": ["The Vision - 24048516441.jpg"],
  "Captain Marvel": ["SDCC 2018 - Captain Marvel cosplay (28726135327).jpg"],
  "Loki": ["SDCC 15 - Loki (19683519581).jpg"],
  "Winter Soldier": ["Fan Expo 2015 - Winter Soldier (21144053724).jpg"],
  "Falcon": ["C2E2 2013 - The Falcon (8689160144).jpg"],
  "War Machine": ["War Machine cosplayer at Phoenix Comicon 2017.jpg"],
  "Star-Lord": ["NTF 2015 SE - 3 Guys (16172685039).jpg"],
  "Gamora": ["Cosplay of Gamora at Brussels Comic Con 2019 (33429877858).jpg"],
  "Groot": ["C2E2 2015 - Groot (17120198969).jpg"],
  "Rocket Raccoon": ["Wikinews B Rocket Raccoon IMG 1053.jpg"],
  "Drax": ["SDCC 2015 - Drax the Destroyer (18974525464).jpg"],
  "Nebula": ["Comiccon Brussels 2023 - Cosplay of Nebula.jpg"],
  "Mantis": ["San Diego Comic-Con 2018 - Mantis cosplay.jpg"],
  "Shuri": ["2018-03-17 17-28-13 ILCE-6500 DSC06409 DxO (41254063404).jpg"],
  "Okoye": ["San Diego Comic-Con 2018 - Okoye cosplay (29723987478).jpg"],
  "Valkyrie": ["WonderCon 2014 - Valkyrie cosplay (13931850111) (2).jpg"],
  "Nick Fury": ["2023-07-15 14-00-53 ILCE-7C DSCHP3017 (53056389758).jpg"],
  "Daredevil": ["SDCC 2012 - Daredevil (7626724342).jpg"],
  "Wolverine": ["AVA Expo 2013 - Wolverine Cosplayer - 03.jpg"],
  "Deadpool": ["Cosplayer of Deadpool, the X-Men at CH1 20160220b.jpg"],
  "Storm": ["Anime Expo 2011 - Storm close-up (5892747839).jpg"],
  "Professor X": ["SDCC13 - Professor X.jpg"],
  "Jean Grey": ["Jean Grey - San Diego Comic-Con 2024.jpg"],
  "Cyclops": ["NYCC 2011 - Cyclops (6252624449).jpg"],
  "Moon Knight": ["Saturday Cosplay Contest Moon Knight Cosplay at GalaxyCon Richmond 2022 03.jpg"],
  "She-Hulk": ["Long Beach Comic Con 2012 - She-Hulk (8156353486).jpg"],
  "Ms. Marvel": ["Dragon Con 2015 - Ms Marvel (21904768165).jpg"],
  "Silver Surfer": ["Silver Surfer cosplayer (8421388039).jpg"],
  "Quicksilver": ["San Diego Comic-Con 2014 - Quicksilver (14768388621).jpg"],
  "Nightcrawler": ["Nightcrawler cosplay.jpg"],
  "Mister Fantastic": ["WonderCon 2017 - Mr. Fantastic Cosplayer.jpg"],
  "Invisible Woman": ["Invisible Woman Cosplayer at the 2024 Comic-Con International.jpg"],
  "Human Torch": ["Wizard World Anaheim 2011 - Human Torch (5674466803).jpg"],
  "The Thing": ["Fantastic Four Cosplays (cropped).jpg"],
  "Thanos": ["THANOS-Cosplay.jpg"],
  "Ultron": ["Cosplay Ultron Dragon Con 2013.jpg"],
  "Hela": ["2018-03-17 13-33-51 ILCE-6500 DSC04915 DxO (28101542348).jpg", "50% 0%"],
  "Green Goblin": ["Wondercon 2016 - Green Goblin Cosplay (25478311013).jpg"],
  "Doctor Octopus": ["Montreal Comiccon 2015 - Doctor Octopus (19266143170).jpg"],
  "Venom": ["Venom cosplay madrid.jpg"],
  "Magneto": ["SDCC 2011 - Magneto (5973045313).jpg"],
  "Doctor Doom": ["LBCC 2013 - Doctor Doom (11027746756) (cropped).jpg"],
  "Kang": ["Dragon Con 2013 - Kang the Conqueror (9697495970).jpg"],
  "Red Skull": ["Red Skull Cosplay at Dragon Con 2015.jpg"],
  "Mysterio": ["New York Comic Con 2013 - Mysterio (10275729573).jpg"],
  "Juggernaut": ["C2E2 2013 - Juggernaut (8687961471).jpg"],
  "Mystique": ["Comic Con Experience - 2014 - Cosplay Mystique (4).jpg"],
  "Red Guardian": ["Red guardian.jpg"],
  "U.S. Agent": ["WonderCon 2015 - US Agent (16427144784).jpg"],
  "Kate Bishop": ["DragonCon 2011 - Marvel Photoshoot Kate Bishop Cosplayer.jpg"],
  "America Chavez": ["Ms. America (13634947554).jpg"],
  "Agatha Harkness": ["Agatha Harkness Cosplay 01.jpg"],
  "Monica Rambeau": ["SDCC 2012 - Pulsar (7573121162) (cropped).jpg"],
  "Red Hulk": ["NYCC 2014 - Red Hulk (15324589919).jpg"],
  "Mighty Thor": ["C2E2 2015 Contest - Thor (16705187554).jpg"],
  "Namor": ["NYCC 2016 - Namor (30165311621).jpg"],
  "Galactus": ["Galactus (9363557704).jpg"],
  "Gambit": ["Comic-Con Dallas 2014 - Gambit Cosplayer.jpg"],
  "Beast": ["Beast cosplayer.jpg"],
  "Punisher": ["Dragon Con 2013 - Punishers (9694727051).jpg"],
  "Kingpin": ["Kingping 2.jpg"],
  "Elektra": ["Dragon Con 2013 - Elektra (9695481190).jpg"],
  "Taskmaster": ["TATE'S Not at Comic-Con! 7 26 14 (14784431274).jpg"],
};

async function commons(params: Record<string, string>): Promise<any> {
  for (let i = 0; i < 8; i++) {
    try {
      const res = await fetch('https://commons.wikimedia.org/w/api.php', {
        method: 'POST',
        headers: { 'user-agent': UA, 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ format: 'json', ...params }),
        signal: AbortSignal.timeout(60_000),
      });
      if (res.ok) return res.json();
    } catch { /* retry */ }
    await sleep(5000 * (i + 1));
  }
  throw new Error('Wikimedia Commons kept failing');
}
const FREE = /^(cc0( 1\.0)?|cc[ -]by(-sa)?([ -]\d\.\d)?( [a-z-]+)?|public domain|pdm|no restrictions|attribution)$/i;
const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

interface Credit { hero: string; file: string; position: string; license: string; licenseUrl: string; artist: string; page: string }
const credits: Record<string, Credit> = {};
const problems: string[] = [];
fs.mkdirSync(OUT_DIR, { recursive: true });

// One batched lookup (Commons answers at most 50 titles per request) keeps well inside its rate limits.
const infoByTitle = new Map<string, any>();
const titles = Object.values(PHOTOS).map(([t]) => `File:${t}`);
for (let i = 0; i < titles.length; i += 40) {
  const data = await commons({ action: 'query', prop: 'imageinfo', iiprop: 'url|extmetadata|mime|size', titles: titles.slice(i, i + 40).join('|') });
  const renamed = new Map<string, string>((data.query?.normalized ?? []).map((n: any) => [n.to, n.from]));
  for (const page of Object.values<any>(data.query?.pages ?? {})) infoByTitle.set(renamed.get(page.title) ?? page.title, page.imageinfo?.[0]);
  await sleep(1500);
}
/** Commons' standard thumbnail URL for a width (standard widths are cached and not throttled). */
const thumbUrl = (url: string, width: number) => {
  url = url.split('?')[0]; // Commons appends tracking parameters to file URLs
  const m = url.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/(\w\/\w\w)\/([^/]+)$/);
  return m ? `${m[1]}/thumb/${m[2]}/${m[3]}/${width}px-${m[3]}` : url;
};

for (const [hero, [title, position = '50% 15%']] of Object.entries(PHOTOS)) {
  const ii = infoByTitle.get(`File:${title}`) ?? infoByTitle.get(`File:${title.replace(/_/g, ' ')}`);
  if (!ii) { problems.push(`${hero}: ${title} not found on Commons`); continue; }
  const meta = ii.extmetadata || {};
  const license = plain(meta.LicenseShortName?.value || '');
  if (!FREE.test(license)) { problems.push(`${hero}: licence "${license || 'unknown'}" not accepted`); continue; }
  if (!/^image\/(jpeg|png)$/.test(ii.mime || '')) { problems.push(`${hero}: unsupported image type ${ii.mime}`); continue; }
  const file = `${slug(hero)}.${ii.mime === 'image/png' ? 'png' : 'jpg'}`;
  const dest = path.join(OUT_DIR, file);
  if (refresh || !fs.existsSync(dest) || fs.statSync(dest).size < 2000) {
    // Ask Commons for one of its standard (cached) thumbnail widths, about MAX_H tall.
    const want = (MAX_H * ii.width) / ii.height;
    const width = [330, 500, 960, 1280].find((w) => w >= want) ?? 1280;
    const url = width < ii.width ? thumbUrl(ii.url, width) : ii.url;
    let saved = false;
    let last = '';
    for (let i = 0; i < 6 && !saved; i++) {
      try {
        const img = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30_000) });
        if (img.ok) { fs.writeFileSync(dest, Buffer.from(await img.arrayBuffer())); saved = true; }
        else { last = `HTTP ${img.status} for ${url}`; await sleep(img.status === 429 ? 10_000 * (i + 1) : 2000); }
      } catch (e) { last = String(e); await sleep(3000 * (i + 1)); }
    }
    if (!saved) { problems.push(`${hero}: photo download failed (${last})`); continue; }
    await sleep(2500);
  }
  credits[slug(hero)] = {
    hero, file, position, license, licenseUrl: meta.LicenseUrl?.value || '',
    artist: plain(meta.Artist?.value || meta.Credit?.value || 'Unknown author').slice(0, 140) || 'Unknown author',
    page: ii.descriptionurl,
  };
}
const keep = new Set(Object.values(credits).map((c) => c.file));
for (const f of fs.readdirSync(OUT_DIR)) if (!keep.has(f)) fs.rmSync(path.join(OUT_DIR, f));

const today = new Date().toISOString().slice(0, 10);
const keys = Object.keys(credits).sort();
fs.writeFileSync(path.join(root, 'shared', 'data', 'heroPhotos.ts'), `// GENERATED by scripts/fetch-hero-photos.ts — do not edit by hand.
// Real-life costume (cosplay) photos of fans dressed as each Marvel-inspired hero, published on
// Wikimedia Commons under free licences. No film stills or comic artwork. Retrieved ${today}.
// Every entry carries the photographer and licence that must be credited wherever the photo is shown.

export interface HeroPhotoInfo { hero: string; file: string; position: string; license: string; licenseUrl: string; artist: string; page: string }

export const HERO_PHOTOS_RETRIEVED = '${today}';

export const HERO_PHOTOS: Record<string, HeroPhotoInfo> = {
${keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(credits[k])},`).join('\n')}
};
`);
console.log(`${keys.length} of ${Object.keys(PHOTOS).length} heroes have a licensed costume photo.`);
if (problems.length) console.log(problems.join('\n'));
