// Original graphic-novel illustrations for hero cards.
//
// Every hero card is drawn here as a moody comic-book cover: a night skyline under a volumetric
// light, the hero as a finely inked bust with realistic proportions, key light from the upper left,
// a coloured rim light, cross-hatched shadows and glowing power effects. All of it is ORIGINAL vector art made for this game from simple shapes — no
// publisher, studio or film artwork is traced, copied or downloaded, and no real person is shown.
// Looks for the Marvel-inspired roster are hand-specified below; the invented Original Heroes get
// a look generated from their class and emblem, so every hero has a full illustration.

import { useId, type ReactNode } from 'react';
import type { HeroCard, HeroClass } from '../../shared/types';
import { hashStr } from '../../shared/util';
import { heroIcon } from './heroArt';

// ───────────────────────── look vocabulary ─────────────────────────

type Head =
  | 'open' | 'cowl' | 'helmet' | 'horned' | 'antler' | 'dome' | 'doom' | 'skull' | 'goblin' | 'symbiote'
  | 'tree' | 'raccoon' | 'flame' | 'rock' | 'robot' | 'visor' | 'hood' | 'magneto' | 'bucket' | 'titan';
type Hair = 'short' | 'swept' | 'long' | 'flowing' | 'bun' | 'bald' | 'messy' | 'slick' | 'braids' | 'spiky' | 'bob' | 'curly';
type Feature =
  | 'ears' | 'horns' | 'wings' | 'fins' | 'patches' | 'web' | 'letterA' | 'antennae' | 'eyepatch' | 'tattoo' | 'markings'
  | 'gem' | 'plate' | 'glasses' | 'goggles' | 'mouthmask' | 'tiara' | 'pointy' | 'crest' | 'beard' | 'goatee' | 'scales'
  | 'mohawk' | 'necklace' | 'grin' | 'bubble' | 'mouthguard';
type Torso = 'plain' | 'yoke' | 'sides' | 'v' | 'center' | 'jacket' | 'bare' | 'armor' | 'stripes' | 'robe' | 'web' | 'split' | 'rock' | 'bark';
type Emblem =
  | 'none' | 'star' | 'arc' | 'spider' | 'bolt' | 'hourglass' | 'moon' | 'four' | 'x' | 'gem' | 'discs' | 'diamond'
  | 'skull' | 'eye' | 'claw' | 'icon' | 'triangle' | 'circle' | 'bird' | 'a' | 'ring';
type Prop =
  | 'none' | 'hammer' | 'shield' | 'bow' | 'claws' | 'spear' | 'swords' | 'sword' | 'gun' | 'gauntlet' | 'wings'
  | 'insectwings' | 'tentacles' | 'board' | 'axe' | 'knives' | 'bomb' | 'club' | 'cannon' | 'blasters' | 'staff' | 'fist';
type Fx =
  | 'none' | 'lightning' | 'repulsor' | 'magic' | 'hex' | 'fire' | 'ice' | 'web' | 'cosmic' | 'gamma' | 'psychic'
  | 'energy' | 'smoke' | 'speed' | 'rings' | 'magnet' | 'time' | 'force' | 'stretch' | 'shadow' | 'sonic' | 'leaves';
type Build = 'slim' | 'normal' | 'broad' | 'hulk';

export interface ComicLook {
  /** Panel background (sunburst) colour. */
  bg: string;
  suit: string;
  suit2?: string;
  trim?: string;
  skin?: string;
  head: Head;
  /** Mask, cowl or helmet colour. */
  mask?: string;
  /** Faceplate colour on a helmet. */
  plate?: string;
  hair?: string;
  hairStyle?: Hair;
  eyes?: 'normal' | 'lens' | 'glow' | 'slit' | 'white' | 'none';
  eyeColor?: string;
  features?: Feature[];
  torso?: Torso;
  emblem?: Emblem;
  emblemColor?: string;
  prop?: Prop;
  propColor?: string;
  fx?: Fx;
  fxColor?: string;
  build?: Build;
  cape?: string;
  collar?: string;
  sfx?: string;
}

const INK = '#0b0b16';
const SKIN = { light: '#f2c6a0', fair: '#f7d4b8', tan: '#d9a274', brown: '#a8714a', dark: '#6e4429', deep: '#4f2f1d' } as const;

// ───────────────────────── colour helpers ─────────────────────────

function rgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as [number, number, number];
}
function mix(hex: string, to: string, t: number): string {
  const a = rgb(hex);
  const b = rgb(to);
  return `#${a.map((c, i) => Math.round(c + (b[i] - c) * t).toString(16).padStart(2, '0')).join('')}`;
}
const dark = (c: string, t = 0.35) => mix(c, '#000000', t);
const light = (c: string, t = 0.4) => mix(c, '#ffffff', t);

// ───────────────────────── the roster's looks ─────────────────────────

const RED = '#d7262e';
const BLUE = '#1f4fbf';
const GOLD = '#f2b61c';
const SILVER = '#c9d1dc';
const BLACK = '#1c1d26';
const GREEN = '#3fa34d';
const PURPLE = '#6a2fb0';

/** Hand-specified looks for the Marvel-inspired roster: colours and motifs only, drawn in this game's own style. */
export const LOOKS: Record<string, ComicLook> = {
  'Iron Man': { bg: '#ffb020', suit: '#c4161c', suit2: GOLD, trim: GOLD, head: 'helmet', mask: '#c4161c', plate: GOLD, eyes: 'glow', eyeColor: '#e6fbff', torso: 'armor', emblem: 'arc', emblemColor: '#8ff3ff', fx: 'repulsor', fxColor: '#9ff6ff', build: 'broad', sfx: 'FWOOSH!' },
  Thor: { bg: '#3d7bff', suit: '#3a3f4f', suit2: SILVER, trim: SILVER, skin: SKIN.fair, head: 'open', hair: '#f3cf5a', hairStyle: 'long', features: ['beard'], torso: 'armor', emblem: 'discs', emblemColor: SILVER, prop: 'hammer', propColor: '#9aa3b2', fx: 'lightning', fxColor: '#dff3ff', build: 'broad', cape: RED, sfx: 'KRA-KOOM!' },
  Hulk: { bg: '#7ad13a', suit: '#5aa83a', skin: '#5aa83a', head: 'open', hair: '#1c2418', hairStyle: 'messy', eyes: 'normal', torso: 'bare', fx: 'gamma', fxColor: '#c9ff5a', build: 'hulk', prop: 'fist', sfx: 'SMASH!' },
  'Captain America': { bg: '#e23b3b', suit: '#2348a8', suit2: RED, trim: '#ffffff', skin: SKIN.fair, head: 'cowl', mask: '#2348a8', eyes: 'normal', features: ['letterA', 'wings'], torso: 'stripes', emblem: 'star', emblemColor: '#ffffff', prop: 'shield', propColor: RED, build: 'broad', sfx: 'KLANG!' },
  'Black Widow': { bg: '#c0283b', suit: BLACK, suit2: '#2c2f3c', trim: RED, skin: SKIN.fair, head: 'open', hair: '#c2361f', hairStyle: 'bob', torso: 'v', emblem: 'hourglass', emblemColor: RED, prop: 'blasters', propColor: '#2f3340', fx: 'energy', fxColor: '#7fd3ff', build: 'slim', sfx: 'ZZRAK!' },
  Hawkeye: { bg: '#8e44d8', suit: '#4b2a7a', suit2: '#22192f', trim: '#b98cff', skin: SKIN.fair, head: 'open', hair: '#8a5a2b', hairStyle: 'short', features: ['goatee'], torso: 'v', emblem: 'triangle', emblemColor: '#b98cff', prop: 'bow', propColor: '#2b2140', fx: 'speed', build: 'normal', sfx: 'THWANG!' },
  'Doctor Strange': { bg: '#ff8a1f', suit: '#1f3c8c', suit2: '#14234f', trim: GOLD, skin: SKIN.fair, head: 'open', hair: '#2b2220', hairStyle: 'swept', features: ['goatee'], torso: 'robe', emblem: 'eye', emblemColor: '#7ff57f', fx: 'magic', fxColor: '#ffb43a', build: 'normal', cape: '#c0202e', collar: '#c0202e', sfx: 'SHAZZT!' },
  'Scarlet Witch': { bg: '#e0244f', suit: '#a3122e', suit2: '#5c0a1c', trim: '#ff6b8a', skin: SKIN.fair, head: 'open', hair: '#8e2a1d', hairStyle: 'flowing', features: ['tiara'], torso: 'v', fx: 'hex', fxColor: '#ff3b6b', build: 'slim', cape: '#7a0d22', sfx: 'HHHXX!' },
  'Spider-Man': { bg: '#2e6bff', suit: '#d3202c', suit2: '#1d4fbf', trim: INK, head: 'cowl', mask: '#d3202c', eyes: 'lens', features: ['web'], torso: 'web', emblem: 'spider', emblemColor: INK, fx: 'web', build: 'slim', sfx: 'THWIP!' },
  'Black Panther': { bg: '#7a4dff', suit: '#191a22', suit2: '#2a2b36', trim: '#c7c9d6', head: 'cowl', mask: '#191a22', eyes: 'white', features: ['ears', 'necklace'], torso: 'armor', emblem: 'claw', emblemColor: '#b48cff', prop: 'claws', propColor: '#e7e9f5', fx: 'energy', fxColor: '#a77bff', build: 'normal', sfx: 'SHRAKK!' },
  'Ant-Man': { bg: '#e8424a', suit: '#b51c25', suit2: INK, trim: SILVER, skin: SKIN.fair, head: 'helmet', mask: '#b51c25', plate: '#3a3f4f', eyes: 'lens', eyeColor: '#ff6b6b', features: ['antennae', 'mouthguard'], torso: 'center', emblem: 'circle', emblemColor: SILVER, fx: 'energy', fxColor: '#ff8a8a', build: 'normal', sfx: 'ZZZIP!' },
  Wasp: { bg: '#ffcc1f', suit: '#24242e', suit2: '#f2b61c', trim: '#f2b61c', skin: SKIN.fair, head: 'open', hair: '#1e1a1a', hairStyle: 'bob', features: ['antennae'], torso: 'sides', emblem: 'bolt', emblemColor: '#f2b61c', prop: 'insectwings', fx: 'energy', fxColor: '#ffe46b', build: 'slim', sfx: 'BZZZT!' },
  Vision: { bg: '#38c06a', suit: '#2f8a46', suit2: '#1d5f30', trim: GOLD, skin: '#c8303b', head: 'robot', mask: '#c8303b', eyes: 'slit', eyeColor: '#7af0ff', features: ['gem'], torso: 'armor', emblem: 'diamond', emblemColor: GOLD, fx: 'energy', fxColor: '#ffe46b', build: 'normal', cape: GOLD, collar: GOLD, sfx: 'VRRMM!' },
  'Captain Marvel': { bg: '#1f63d9', suit: '#c42232', suit2: '#1f3a8c', trim: GOLD, skin: SKIN.fair, head: 'open', hair: '#f0c75e', hairStyle: 'swept', eyes: 'glow', eyeColor: '#ffe08a', torso: 'sides', emblem: 'star', emblemColor: GOLD, fx: 'cosmic', fxColor: '#ffd36b', build: 'normal', sfx: 'FWAAM!' },
  Loki: { bg: '#2fa86a', suit: '#1f6b3a', suit2: '#12301f', trim: GOLD, skin: SKIN.fair, head: 'horned', mask: GOLD, hair: '#121212', hairStyle: 'slick', torso: 'armor', emblem: 'none', prop: 'staff', propColor: GOLD, fx: 'hex', fxColor: '#6dff9e', build: 'slim', cape: '#1f6b3a', sfx: 'KNEEL!' },
  'Winter Soldier': { bg: '#5d6f8c', suit: '#252a36', suit2: '#383f4f', trim: SILVER, skin: SKIN.fair, head: 'open', hair: '#2a211c', hairStyle: 'long', features: ['mouthmask'], torso: 'split', emblem: 'star', emblemColor: '#d3202c', prop: 'gun', propColor: '#2d3240', fx: 'speed', build: 'broad', sfx: 'KRAK!' },
  Falcon: { bg: '#e8572e', suit: '#2b2f3c', suit2: '#b8222a', trim: SILVER, skin: SKIN.dark, head: 'open', hair: '#121212', hairStyle: 'short', features: ['goggles'], torso: 'sides', emblem: 'bird', emblemColor: '#ffffff', prop: 'wings', propColor: '#cfd5df', fx: 'speed', build: 'normal', sfx: 'WHOOSH!' },
  'War Machine': { bg: '#7b8597', suit: '#4b515e', suit2: '#2b2f38', trim: SILVER, head: 'helmet', mask: '#4b515e', plate: '#2b2f38', eyes: 'glow', eyeColor: '#dff6ff', torso: 'armor', emblem: 'arc', emblemColor: '#9ff6ff', prop: 'cannon', propColor: '#2b2f38', fx: 'repulsor', fxColor: '#ffd36b', build: 'broad', sfx: 'BRRRAT!' },
  'Star-Lord': { bg: '#ff6a2b', suit: '#7a2121', suit2: '#3a2a24', trim: SILVER, head: 'helmet', mask: '#3d3f49', plate: '#2c2d35', eyes: 'glow', eyeColor: '#ff4a3a', features: ['bubble'], torso: 'jacket', emblem: 'none', prop: 'blasters', propColor: '#6b6f7c', fx: 'cosmic', fxColor: '#ff9a5a', build: 'normal', sfx: 'PEW PEW!' },
  Gamora: { bg: '#2fb38a', suit: '#2b2d3a', suit2: '#4a3a58', trim: SILVER, skin: '#5fae6b', head: 'open', hair: '#1c1420', hairStyle: 'long', features: ['markings'], torso: 'v', emblem: 'none', prop: 'sword', propColor: '#dfe4ee', fx: 'speed', build: 'slim', sfx: 'SHHINK!' },
  Groot: { bg: '#6fbf4a', suit: '#7a5532', suit2: '#5a3d22', skin: '#8a6239', head: 'tree', torso: 'bark', fx: 'leaves', fxColor: '#7fd34f', build: 'broad', sfx: 'I AM!' },
  'Rocket Raccoon': { bg: '#ff8a1f', suit: '#e0641c', suit2: '#7a3a14', trim: SILVER, skin: '#8b6a4f', head: 'raccoon', torso: 'yoke', emblem: 'none', prop: 'gun', propColor: '#5a6070', fx: 'energy', fxColor: '#ffd36b', build: 'slim', sfx: 'KA-BLAM!' },
  Drax: { bg: '#c83a3a', suit: '#8a9198', skin: '#8a9198', head: 'open', hairStyle: 'bald', features: ['markings'], torso: 'bare', emblem: 'none', prop: 'knives', propColor: '#e1e5ee', build: 'hulk', sfx: 'RAAAH!' },
  Nebula: { bg: '#3f63d9', suit: '#2a2c38', suit2: '#45495a', trim: SILVER, skin: '#4f7fd6', head: 'open', hairStyle: 'bald', features: ['plate'], eyes: 'normal', eyeColor: '#1b1b24', torso: 'armor', emblem: 'none', prop: 'knives', propColor: '#d8dde8', fx: 'energy', fxColor: '#8fb6ff', build: 'slim', sfx: 'SKREE!' },
  Mantis: { bg: '#5fd18a', suit: '#2f8a5a', suit2: '#1b4f34', trim: GOLD, skin: SKIN.light, head: 'open', hair: '#121212', hairStyle: 'bob', features: ['antennae'], eyes: 'white', torso: 'v', emblem: 'none', fx: 'psychic', fxColor: '#b6ff8a', build: 'slim', sfx: 'SLEEP!' },
  Shuri: { bg: '#8a4dff', suit: '#24202e', suit2: '#5b2a9a', trim: SILVER, skin: SKIN.dark, head: 'open', hair: '#121212', hairStyle: 'braids', torso: 'armor', emblem: 'triangle', emblemColor: '#b48cff', prop: 'gauntlet', propColor: '#a77bff', fx: 'energy', fxColor: '#a77bff', build: 'slim', sfx: 'ZRAAK!' },
  Okoye: { bg: '#d92f2f', suit: '#a3121e', suit2: '#5c0a12', trim: GOLD, skin: SKIN.deep, head: 'open', hairStyle: 'bald', features: ['tattoo', 'necklace'], torso: 'armor', emblem: 'none', prop: 'spear', propColor: '#e1e5ee', build: 'normal', sfx: 'HYAAH!' },
  Valkyrie: { bg: '#4b7bd9', suit: '#dfe4ee', suit2: '#2c3e7a', trim: '#2c3e7a', skin: SKIN.brown, head: 'open', hair: '#1c1412', hairStyle: 'braids', torso: 'armor', emblem: 'none', prop: 'sword', propColor: '#e8edf6', fx: 'lightning', fxColor: '#dff3ff', build: 'normal', cape: '#2c3e7a', sfx: 'SHHRAK!' },
  Wong: { bg: '#ff9a2b', suit: '#a8541a', suit2: '#6b2f0e', trim: GOLD, skin: SKIN.tan, head: 'open', hairStyle: 'bald', torso: 'robe', emblem: 'none', fx: 'magic', fxColor: '#ffb43a', build: 'broad', sfx: 'SHAZZT!' },
  'Nick Fury': { bg: '#3a4458', suit: '#16171e', suit2: '#2a2c36', trim: '#5a5f6e', skin: SKIN.deep, head: 'open', hairStyle: 'bald', features: ['eyepatch', 'goatee'], torso: 'jacket', emblem: 'none', prop: 'gun', propColor: '#2d3240', build: 'broad', sfx: 'BLAM!' },
  Daredevil: { bg: '#b3121f', suit: '#a3121e', suit2: '#5c0a12', trim: INK, skin: SKIN.fair, head: 'cowl', mask: '#a3121e', eyes: 'none', features: ['horns'], torso: 'plain', emblem: 'none', prop: 'club', propColor: '#7a0d14', fx: 'sonic', fxColor: '#ff6b6b', build: 'normal', sfx: 'WHAKK!' },
  Wolverine: { bg: '#f2c21c', suit: '#f2c21c', suit2: '#1f4fbf', trim: INK, skin: SKIN.light, head: 'cowl', mask: '#f2c21c', eyes: 'white', features: ['fins'], torso: 'sides', emblem: 'x', emblemColor: RED, prop: 'claws', propColor: '#e7e9f5', build: 'broad', sfx: 'SNIKT!' },
  Deadpool: { bg: '#2b2b38', suit: '#b3121f', suit2: INK, trim: INK, head: 'cowl', mask: '#b3121f', eyes: 'white', features: ['patches'], torso: 'sides', emblem: 'circle', emblemColor: INK, prop: 'swords', propColor: '#e7e9f5', fx: 'none', build: 'normal', sfx: 'CHIMI!' },
  Storm: { bg: '#5a6fa8', suit: BLACK, suit2: '#2f3242', trim: SILVER, skin: SKIN.dark, head: 'open', hair: '#f4f6fb', hairStyle: 'flowing', eyes: 'white', features: ['tiara'], torso: 'v', emblem: 'none', fx: 'lightning', fxColor: '#e9f6ff', build: 'slim', cape: '#2f3242', sfx: 'KRAKOOM!' },
  'Professor X': { bg: '#8a5cff', suit: '#1f2a4a', suit2: '#121a30', trim: '#c7c9d6', skin: SKIN.fair, head: 'open', hairStyle: 'bald', torso: 'jacket', emblem: 'x', emblemColor: GOLD, fx: 'psychic', fxColor: '#c7a2ff', build: 'normal', sfx: 'MMMNN!' },
  'Jean Grey': { bg: '#ff7a1f', suit: '#2f8a3f', suit2: GOLD, trim: GOLD, skin: SKIN.fair, head: 'open', hair: '#c2361f', hairStyle: 'flowing', eyes: 'glow', eyeColor: '#fff2a8', torso: 'sides', emblem: 'bird', emblemColor: GOLD, fx: 'fire', fxColor: '#ffb21f', build: 'slim', sfx: 'FWOOM!' },
  Cyclops: { bg: '#2f63d9', suit: '#1d3a8c', suit2: GOLD, trim: GOLD, skin: SKIN.fair, head: 'visor', mask: '#1d3a8c', hair: '#5a3a22', hairStyle: 'short', eyeColor: '#ff3b3b', torso: 'sides', emblem: 'x', emblemColor: RED, fx: 'repulsor', fxColor: '#ff4a4a', build: 'normal', sfx: 'ZZARK!' },
  'Shang-Chi': { bg: '#e8a21c', suit: '#b3121f', suit2: GOLD, trim: GOLD, skin: SKIN.light, head: 'open', hair: '#121212', hairStyle: 'swept', torso: 'robe', emblem: 'none', fx: 'rings', fxColor: '#5ad8ff', build: 'normal', sfx: 'HWA-TAH!' },
  'Moon Knight': { bg: '#3a4068', suit: '#eef1f7', suit2: '#c9cfdc', trim: '#9aa3b8', head: 'hood', mask: '#eef1f7', eyes: 'white', torso: 'robe', emblem: 'moon', emblemColor: '#9aa3b8', prop: 'staff', propColor: '#c9cfdc', fx: 'shadow', fxColor: '#cfd8ff', build: 'normal', cape: '#eef1f7', sfx: 'KRUNCH!' },
  'She-Hulk': { bg: '#a35cff', suit: '#5a2f9a', suit2: '#f2f4fa', trim: '#f2f4fa', skin: '#5fb54a', head: 'open', hair: '#121a12', hairStyle: 'long', torso: 'sides', emblem: 'none', fx: 'gamma', fxColor: '#b8ff6b', prop: 'fist', build: 'broad', sfx: 'OBJECTION!' },
  'Ms. Marvel': { bg: '#ff5a3a', suit: '#1f3a8c', suit2: '#d3202c', trim: GOLD, skin: SKIN.tan, head: 'open', hair: '#1c1412', hairStyle: 'long', features: ['mouthmask'], torso: 'v', emblem: 'bolt', emblemColor: GOLD, prop: 'fist', propColor: '#ffd36b', fx: 'energy', fxColor: '#ffd36b', build: 'slim', sfx: 'EMBIGGEN!' },
  'Silver Surfer': { bg: '#2a3f9a', suit: '#d6dde8', skin: '#d6dde8', head: 'open', hairStyle: 'bald', eyes: 'white', torso: 'bare', emblem: 'none', prop: 'board', propColor: '#e8eef8', fx: 'cosmic', fxColor: '#e8f2ff', build: 'normal', sfx: 'SHWOOM!' },
  Quicksilver: { bg: '#2fb8ff', suit: '#1f6bd9', suit2: '#e8f2ff', trim: '#e8f2ff', skin: SKIN.fair, head: 'open', hair: '#e8edf4', hairStyle: 'spiky', torso: 'split', emblem: 'bolt', emblemColor: '#e8f2ff', fx: 'speed', fxColor: '#bfe6ff', build: 'slim', sfx: 'ZOOM!' },
  Nightcrawler: { bg: '#4b3aa8', suit: '#b3121f', suit2: INK, trim: INK, skin: '#2f4fa8', head: 'open', hair: '#121a3a', hairStyle: 'messy', eyes: 'glow', eyeColor: '#ffe46b', features: ['pointy'], torso: 'center', emblem: 'none', fx: 'smoke', fxColor: '#8a6bd9', build: 'slim', sfx: 'BAMF!' },
  'Mister Fantastic': { bg: '#3d7bff', suit: '#1f4fbf', suit2: INK, trim: '#ffffff', skin: SKIN.fair, head: 'open', hair: '#3a2a22', hairStyle: 'swept', features: ['glasses'], torso: 'yoke', emblem: 'four', emblemColor: '#ffffff', fx: 'stretch', fxColor: '#1f4fbf', build: 'slim', sfx: 'BOING!' },
  'Invisible Woman': { bg: '#6fc6ff', suit: '#1f4fbf', suit2: INK, trim: '#ffffff', skin: SKIN.fair, head: 'open', hair: '#f0cf6b', hairStyle: 'long', torso: 'yoke', emblem: 'four', emblemColor: '#ffffff', fx: 'force', fxColor: '#bfe9ff', build: 'slim', sfx: 'FZZZM!' },
  'Human Torch': { bg: '#ff5a1f', suit: '#1f4fbf', suit2: INK, trim: '#ffffff', skin: '#ff9a2b', head: 'flame', torso: 'yoke', emblem: 'four', emblemColor: '#ffffff', fx: 'fire', fxColor: '#ffcf3a', build: 'slim', sfx: 'FLAME ON!' },
  'The Thing': { bg: '#3d7bff', suit: '#e07b2f', suit2: '#1f4fbf', skin: '#e07b2f', head: 'rock', torso: 'rock', emblem: 'none', prop: 'fist', build: 'hulk', sfx: 'CLOBBER!' },
  // villains expansion
  Thanos: { bg: '#6a2fb0', suit: '#2f3a8c', suit2: GOLD, trim: GOLD, skin: '#8a5fb8', head: 'titan', mask: GOLD, features: ['scales'], torso: 'armor', emblem: 'none', prop: 'gauntlet', propColor: GOLD, fx: 'cosmic', fxColor: '#ffd36b', build: 'hulk', sfx: 'SNAP!' },
  Ultron: { bg: '#b3121f', suit: '#9aa3b2', suit2: '#5a6070', trim: '#ff3b3b', skin: '#aab3c2', head: 'robot', mask: '#aab3c2', eyes: 'glow', eyeColor: '#ff3b3b', features: ['grin'], torso: 'armor', emblem: 'circle', emblemColor: '#ff3b3b', fx: 'repulsor', fxColor: '#ff4a4a', build: 'broad', sfx: 'NO STRINGS!' },
  Hela: { bg: '#2fbf5a', suit: '#16201a', suit2: '#1f6b3a', trim: '#2fbf5a', skin: '#e9e3dc', head: 'antler', mask: '#121614', hair: '#121212', hairStyle: 'slick', torso: 'v', emblem: 'none', prop: 'swords', propColor: '#3a4a40', fx: 'magic', fxColor: '#6dff9e', build: 'slim', cape: '#121614', sfx: 'KNEEL!' },
  Killmonger: { bg: '#e8a21c', suit: '#2a2420', suit2: GOLD, trim: GOLD, skin: SKIN.dark, head: 'open', hair: '#121212', hairStyle: 'curly', features: ['necklace', 'scales'], torso: 'armor', emblem: 'claw', emblemColor: GOLD, prop: 'claws', propColor: GOLD, fx: 'energy', fxColor: '#ffd36b', build: 'broad', sfx: 'GRRAHH!' },
  'Green Goblin': { bg: '#6a2fb0', suit: '#3f8a2f', suit2: PURPLE, trim: PURPLE, skin: '#58a33a', head: 'goblin', mask: PURPLE, eyes: 'glow', eyeColor: '#ffe46b', torso: 'yoke', emblem: 'none', prop: 'bomb', propColor: '#ff7a1f', fx: 'fire', fxColor: '#ffb21f', build: 'normal', sfx: 'HA HA HA!' },
  'Doctor Octopus': { bg: '#3fa36a', suit: '#2f6b3a', suit2: '#1b3f22', trim: GOLD, skin: SKIN.light, head: 'open', hair: '#3a2a1c', hairStyle: 'bob', features: ['glasses'], torso: 'jacket', emblem: 'none', prop: 'tentacles', propColor: '#8a93a4', build: 'broad', sfx: 'KLANK!' },
  Venom: { bg: '#5a3fd9', suit: '#121218', suit2: '#2a2a36', trim: '#f4f6fb', head: 'symbiote', mask: '#121218', torso: 'plain', emblem: 'spider', emblemColor: '#f4f6fb', fx: 'web', build: 'hulk', sfx: 'WE ARE!' },
  Magneto: { bg: '#8a2fb0', suit: '#b3121f', suit2: PURPLE, trim: PURPLE, skin: SKIN.fair, head: 'magneto', mask: '#b3121f', eyes: 'normal', torso: 'v', emblem: 'none', fx: 'magnet', fxColor: '#d08aff', build: 'normal', cape: PURPLE, sfx: 'KRRZZT!' },
  'Doctor Doom': { bg: '#2fa85a', suit: '#5a6070', suit2: '#1f6b3a', trim: GOLD, head: 'doom', mask: '#8a93a4', eyes: 'glow', eyeColor: '#7dff8a', torso: 'armor', emblem: 'none', fx: 'magic', fxColor: '#7dff8a', build: 'broad', cape: '#1f6b3a', collar: '#1f6b3a', sfx: 'DOOM!' },
  Kang: { bg: '#3fa8a8', suit: '#2f3a8c', suit2: '#2f8a6b', trim: GOLD, skin: '#5a7fd9', head: 'bucket', mask: '#2f8a6b', plate: '#5a7fd9', eyes: 'normal', torso: 'armor', emblem: 'circle', emblemColor: GOLD, fx: 'time', fxColor: '#6bffe6', build: 'broad', collar: '#2f8a6b', sfx: 'TIME!' },
  'Red Skull': { bg: '#b3121f', suit: '#2b3a2a', suit2: '#1b2418', trim: '#c2361f', skin: '#c8303b', head: 'skull', torso: 'jacket', emblem: 'skull', emblemColor: '#c2361f', prop: 'gun', propColor: '#2d3240', fx: 'energy', fxColor: '#7fd3ff', build: 'normal', sfx: 'HAIL!' },
  Mysterio: { bg: '#3fa86a', suit: '#2f8a3f', suit2: '#1b4f22', trim: GOLD, head: 'dome', mask: '#2f8a3f', torso: 'armor', emblem: 'eye', emblemColor: GOLD, fx: 'smoke', fxColor: '#7dff9e', build: 'normal', cape: PURPLE, sfx: 'ILLUSION!' },
  Dormammu: { bg: '#3a1f6b', suit: '#3a1f6b', suit2: '#1b0f36', trim: '#ff8a1f', skin: '#ff8a1f', head: 'flame', torso: 'robe', emblem: 'eye', emblemColor: '#ff8a1f', fx: 'fire', fxColor: '#c45aff', build: 'broad', collar: '#2a1650', sfx: 'BARGAIN!' },
  Juggernaut: { bg: '#a85a2f', suit: '#a8541a', suit2: '#6b3410', trim: '#9aa3b2', skin: SKIN.fair, head: 'bucket', mask: '#7a3a14', plate: SKIN.fair, eyes: 'normal', torso: 'armor', emblem: 'none', prop: 'fist', build: 'hulk', sfx: 'NOTHING STOPS!' },
  Mystique: { bg: '#d9a21c', suit: '#2f5fbf', skin: '#2f5fbf', head: 'open', hair: '#c2361f', hairStyle: 'slick', eyes: 'glow', eyeColor: '#ffe46b', features: ['scales'], torso: 'bare', emblem: 'none', fx: 'shadow', fxColor: '#7fa8ff', build: 'slim', sfx: 'SHIFT!' },
  Abomination: { bg: '#2f8a5a', suit: '#4f7a3a', skin: '#5f8f42', head: 'open', hairStyle: 'bald', features: ['fins', 'scales', 'pointy'], eyes: 'glow', eyeColor: '#ffe46b', torso: 'bare', emblem: 'none', fx: 'gamma', fxColor: '#b8ff6b', prop: 'fist', build: 'hulk', sfx: 'GRAAAH!' },
};

// ───────────────────────── looks for the invented roster ─────────────────────────

const CLASS_PALETTE: Record<HeroClass, { suits: string[]; bg: string[]; fx: Fx[]; build: Build; props: Prop[] }> = {
  Tank: { suits: ['#2f5fbf', '#a8541a', '#5a6070', '#2f8a5a'], bg: ['#3d7bff', '#e8a21c', '#7b8597'], fx: ['energy', 'force', 'lightning'], build: 'broad', props: ['shield', 'fist', 'hammer'] },
  Damage: { suits: ['#b3121f', '#e0641c', '#2a2420', '#7a2121'], bg: ['#ff5a1f', '#e23b3b', '#ffb020'], fx: ['fire', 'lightning', 'speed'], build: 'normal', props: ['sword', 'blasters', 'spear', 'claws'] },
  Mystic: { suits: ['#5a2f9a', '#1f3c8c', '#3a1f6b', '#a3122e'], bg: ['#8a4dff', '#ff8a1f', '#2fa86a'], fx: ['magic', 'hex', 'cosmic'], build: 'slim', props: ['staff', 'none'] },
  Tech: { suits: ['#1f6bd9', '#3a3f4f', '#2f8a8a', '#4b515e'], bg: ['#2fb8ff', '#38c06a', '#ffb020'], fx: ['repulsor', 'energy', 'time'], build: 'normal', props: ['gun', 'gauntlet', 'none'] },
  Controller: { suits: ['#4b2a7a', '#2f3a8c', '#16201a', '#2a3f9a'], bg: ['#6a2fb0', '#3fa8a8', '#5a6fa8'], fx: ['psychic', 'magnet', 'ice'], build: 'slim', props: ['none', 'staff'] },
  Support: { suits: ['#2f8a46', '#f2f4fa', '#1f6bd9', '#b8862f'], bg: ['#5fd18a', '#6fc6ff', '#ffcc1f'], fx: ['energy', 'leaves', 'force'], build: 'normal', props: ['none', 'shield'] },
};
const SKINS = [SKIN.light, SKIN.fair, SKIN.tan, SKIN.brown, SKIN.dark, SKIN.deep];
const HAIRS = ['#1c1412', '#5a3a22', '#c2361f', '#f0cf6b', '#e8edf4', '#3a2a22'];
const HAIR_STYLES: Hair[] = ['short', 'swept', 'long', 'bun', 'spiky', 'braids', 'slick', 'curly', 'bob'];
const SFX_BY_CLASS: Record<HeroClass, string[]> = {
  Tank: ['KRUNCH!', 'BOOM!', 'WHAMM!'], Damage: ['KA-POW!', 'BLAM!', 'ZRAK!'], Mystic: ['SHAZZT!', 'WOOSH!', 'FWASH!'],
  Tech: ['BZZT!', 'ZAP!', 'KLANK!'], Controller: ['MMMNN!', 'VRRMM!', 'ZWOOM!'], Support: ['SHINE!', 'HUMMM!', 'GLOW!'],
};

function pick<T>(list: readonly T[], seed: number, salt: number): T {
  return list[(seed >>> salt) % list.length];
}

/** The look for any hero: hand-specified for the Marvel-inspired roster, generated for everyone else. */
export function comicLook(card: HeroCard): ComicLook {
  const fixed = LOOKS[card.name];
  if (fixed) return fixed;
  const seed = hashStr(card.name);
  const p = CLASS_PALETTE[card.cls];
  const suit = pick(p.suits, seed, 1);
  const masked = (seed >>> 3) % 4; // 0-1 open face, 2 open-jaw cowl, 3 helmet
  const head: Head = masked < 2 ? (card.cls === 'Mystic' && (seed >>> 5) % 3 === 0 ? 'hood' : 'open') : masked === 2 ? 'cowl' : card.cls === 'Mystic' ? 'hood' : 'helmet';
  const flyer = card.tags.includes('flyer');
  return {
    bg: pick(p.bg, seed, 2),
    suit,
    suit2: dark(suit, 0.45),
    trim: pick([GOLD, SILVER, '#ffffff', '#5ad8ff'], seed, 4),
    skin: pick(SKINS, seed, 5),
    head,
    mask: suit,
    plate: pick([GOLD, SILVER, light(suit, 0.45)], seed, 6),
    hair: pick(HAIRS, seed, 7),
    hairStyle: pick(HAIR_STYLES, seed, 8),
    eyes: head === 'open' || head === 'cowl' ? 'normal' : head === 'helmet' ? 'glow' : 'white',
    eyeColor: head === 'helmet' ? '#dff6ff' : undefined,
    features: head === 'open' && (seed >>> 9) % 4 === 0 ? ['goatee'] : [],
    torso: pick<Torso>(['sides', 'yoke', 'v', 'center', 'armor', 'split'], seed, 10),
    emblem: 'icon',
    emblemColor: '#ffffff',
    prop: flyer && (seed >>> 11) % 2 ? 'wings' : pick(p.props, seed, 12),
    propColor: pick([SILVER, GOLD, '#5a6070'], seed, 13),
    fx: pick(p.fx, seed, 14),
    fxColor: light(pick(p.bg, seed, 2), 0.35),
    build: card.cls === 'Tank' && card.stats[0] >= 92 ? 'hulk' : p.build,
    cape: (seed >>> 15) % 3 === 0 ? dark(suit, 0.3) : undefined,
    sfx: pick(SFX_BY_CLASS[card.cls], seed, 16),
  };
}

// ───────────────────────── geometry ─────────────────────────

const BODY: Record<Build, string> = {
  slim: 'M36 210 C37 172 52 144 78 135 Q89 132 93 130 L107 130 Q111 132 122 135 C148 144 163 172 164 210 Z',
  normal: 'M26 210 C27 168 44 138 74 129 Q87 125 92 123 L108 123 Q113 125 126 129 C156 138 173 168 174 210 Z',
  broad: 'M12 210 C14 160 36 130 70 121 Q86 117 92 116 L108 116 Q114 117 130 121 C164 130 186 160 188 210 Z',
  hulk: 'M-2 210 C0 152 26 118 64 109 Q84 104 92 104 L108 104 Q116 104 136 109 C174 118 200 152 202 210 Z',
};
const SHOULDER_Y: Record<Build, number> = { slim: 131, normal: 124, broad: 117, hulk: 105 };
const FACE = 'M79 76 C79 59 88 51 100 51 C112 51 121 59 121 76 L120 88 C118 99 110 107 100 108 C90 107 82 99 80 88 Z';
const HEAD_TOP = 'M78 80 C76 58 88 47 100 47 C112 47 124 58 122 80 C122 70 116 60 100 60 C84 60 78 70 78 80 Z';
const BEARD = 'M80 86 C81 102 91 113 100 114 C109 113 119 102 120 86 C117 97 110 104 100 104 C90 104 83 97 80 86 Z';
const GOATEE = 'M93 97 C93 104 96 109 100 109 C104 109 107 104 107 97 C104 100 96 100 93 97 Z';

const inkLine = (w = 2.2) => ({ stroke: INK, strokeWidth: w * 0.8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const });

function star(cx: number, cy: number, r: number, inner = 0.42): string {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * inner : r;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `;
  }
  return d + 'Z';
}
function burst(cx: number, cy: number, r1: number, r2: number, n: number, seed: number): string {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n + (seed % 7) * 0.05;
    const r = i % 2 ? r2 * (0.85 + ((seed >>> (i % 16)) & 3) * 0.06) : r1;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)} `;
  }
  return d + 'Z';
}
function bolt(x: number, y: number, len: number, seed: number): string {
  let d = `M${x} ${y}`;
  let cx = x;
  let cy = y;
  for (let i = 0; i < 5; i++) {
    cx += (((seed >>> (i * 3)) & 7) - 3.5) * 4;
    cy += len / 5;
    d += ` L${cx.toFixed(1)} ${cy.toFixed(1)}`;
  }
  return d;
}

// ───────────────────────── renderer ─────────────────────────

/** A full graphic-novel style illustration of the hero. */
export function ComicHeroArt({ card }: { card: HeroCard }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const L = comicLook(card);
  const seed = hashStr(card.name);
  const build = L.build ?? 'normal';
  const skin = L.skin ?? SKIN.fair;
  const mask = L.mask ?? L.suit;
  const suit2 = L.suit2 ?? dark(L.suit, 0.4);
  const trim = L.trim ?? '#ffffff';
  const f = new Set(L.features ?? []);
  const fxColor = L.fxColor ?? light(L.bg, 0.5);
  const rimColor = light(fxColor, 0.25);
  const sy = SHOULDER_Y[build];
  const villain = card.tags.includes('villain');
  const id = (s: string) => `${s}${uid}`;
  const url = (s: string) => `url(#${id(s)})`;
  const sky = mix(L.bg, '#070914', villain ? 0.78 : 0.7);
  // Realistic proportions: the head sits a touch smaller on broader shoulders; big builds carry it lower.
  const headT = build === 'hulk' ? 'translate(100 84) scale(0.98) translate(-100 -80)' : build === 'slim' ? 'translate(100 84) scale(0.9) translate(-100 -80)' : 'translate(100 82) scale(0.9) translate(-100 -80)';

  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="comic-art" data-look={card.name in LOOKS ? 'roster' : 'generated'}>
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky} />
          <stop offset="0.65" stopColor={mix(sky, '#000000', 0.45)} />
          <stop offset="1" stopColor="#03040a" />
        </linearGradient>
        <radialGradient id={id('beam')} cx="50%" cy="30%" r="55%">
          <stop offset="0" stopColor={light(L.bg, 0.25)} stopOpacity="0.75" />
          <stop offset="0.45" stopColor={L.bg} stopOpacity="0.28" />
          <stop offset="1" stopColor={L.bg} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.3" stopColor={fxColor} stopOpacity="0.85" />
          <stop offset="1" stopColor={fxColor} stopOpacity="0" />
        </radialGradient>
        {/* shadow side of every surface: light comes from the upper left */}
        <linearGradient id={id('shade')} x1="0.2" y1="0.15" x2="0.95" y2="0.75">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="0.42" stopColor="#000000" stopOpacity="0" />
          <stop offset="0.62" stopColor="#000000" stopOpacity="0.38" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={id('floor')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.55" />
        </linearGradient>
        <pattern id={id('hatch')} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <path d="M0 0 L0 3" stroke={INK} strokeWidth="0.7" />
        </pattern>
        <pattern id={id('xhatch')} width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
          <path d="M0 0 L0 3.4" stroke={INK} strokeWidth="0.6" />
        </pattern>
        <filter id={id('white')} x="-5%" y="-5%" width="110%" height="110%">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        <mask id={id('figmask')} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <use href={`#${id('fig')}`} filter={url('white')} />
        </mask>
        {/* coloured rim light on the right edge, soft warm key light on the left edge */}
        <filter id={id('rim')} x="-10%" y="-10%" width="120%" height="120%">
          <feOffset in="SourceAlpha" dx="-1.6" dy="0.4" result="off" />
          <feComposite in="SourceAlpha" in2="off" operator="out" result="edge" />
          <feGaussianBlur in="edge" stdDeviation="0.7" result="soft" />
          <feFlood floodColor={rimColor} result="c" />
          <feComposite in="c" in2="soft" operator="in" result="rim" />
          <feGaussianBlur in="rim" stdDeviation="1.4" result="bloom" />
          <feMerge><feMergeNode in="bloom" /><feMergeNode in="rim" /></feMerge>
        </filter>
        <filter id={id('key')} x="-10%" y="-10%" width="120%" height="120%">
          <feOffset in="SourceAlpha" dx="1.1" dy="1.3" result="off" />
          <feComposite in="SourceAlpha" in2="off" operator="out" result="edge" />
          <feGaussianBlur in="edge" stdDeviation="0.5" result="soft" />
          <feFlood floodColor="#fff4dc" floodOpacity="0.32" result="c" />
          <feComposite in="c" in2="soft" operator="in" />
        </filter>
        <filter id={id('bloom')} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id={id('vig')} cx="50%" cy="45%" r="72%">
          <stop offset="0.55" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.75" />
        </radialGradient>
        <clipPath id={id('body')}><path d={BODY[build]} /></clipPath>
        <radialGradient id={id('skin')} cx="38%" cy="32%" r="78%">
          <stop offset="0" stopColor={light(skin, 0.22)} />
          <stop offset="0.5" stopColor={skin} />
          <stop offset="1" stopColor={dark(skin, 0.34)} />
        </radialGradient>
        <radialGradient id={id('mask')} cx="36%" cy="28%" r="80%">
          <stop offset="0" stopColor={light(mask, 0.3)} />
          <stop offset="0.45" stopColor={mask} />
          <stop offset="1" stopColor={dark(mask, 0.45)} />
        </radialGradient>
        <linearGradient id={id('suit')} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={light(L.suit, 0.2)} />
          <stop offset="0.45" stopColor={L.suit} />
          <stop offset="1" stopColor={dark(L.suit, 0.4)} />
        </linearGradient>
        <linearGradient id={id('bare')} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={light(skin, 0.18)} />
          <stop offset="0.45" stopColor={skin} />
          <stop offset="1" stopColor={dark(skin, 0.38)} />
        </linearGradient>
      </defs>

      {/* night sky, light beam, skyline and embers */}
      <rect width="200" height="200" fill={url('sky')} />
      <rect width="200" height="200" fill={url('beam')} />
      <g opacity="0.22">
        {[-24, -8, 8, 24].map((a) => <path key={a} d="M100 -20 L88 200 L112 200 Z" transform={`rotate(${a} 100 -20)`} fill={light(L.bg, 0.4)} opacity={0.35} />)}
      </g>
      <Skyline seed={seed} color={mix(sky, '#000000', 0.55)} lit={light(L.bg, 0.2)} />
      <rect width="200" height="200" fill={url('hatch')} opacity="0.07" />
      <g filter={url('bloom')}>
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={((seed >>> (i % 24)) * 7 + i * 37) % 200} cy={10 + (((seed >>> ((i + 5) % 24)) * 3 + i * 23) % 120)} r={0.5 + (i % 3) * 0.45} fill={fxColor} opacity={0.45 + (i % 3) * 0.15} />)}
      </g>
      <g filter={url('bloom')}><Fx kind={L.fx ?? 'none'} color={fxColor} seed={seed} uid={uid} layer="back" /></g>

      {/* the figure */}
      <g transform="translate(100 188) scale(1.16) translate(-100 -188)">
      <g id={id('fig')}>
        {L.cape && <path d="M-8 210 C2 156 40 118 82 116 L118 116 C160 118 198 156 208 210 Z" fill={L.cape} {...inkLine(2.6)} />}
        {L.cape && <path d="M40 210 C44 176 54 150 70 134 M160 210 C156 176 146 150 130 134" fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="1.1" />}
        <PropBack prop={L.prop ?? 'none'} color={L.propColor ?? SILVER} trim={trim} build={build} />
        <g transform={headT}><BackHair L={L} /></g>
        <path d={BODY[build]} fill={L.torso === 'bare' || L.torso === 'rock' || L.torso === 'bark' ? url('bare') : url('suit')} />
        <g clipPath={url('body')}>
          <TorsoPattern torso={L.torso ?? 'plain'} suit={L.suit} suit2={suit2} trim={trim} skin={skin} sy={sy} />
          <Anatomy sy={sy} build={build} bare={L.torso === 'bare'} />
        </g>
        <path d={BODY[build]} fill="none" {...inkLine(2.6)} />
        {L.collar && (
          <g>
            <path d="M66 140 C54 108 60 86 72 78 L84 128 Z" fill={L.collar} {...inkLine(2.2)} />
            <path d="M134 140 C146 108 140 86 128 78 L116 128 Z" fill={dark(L.collar, 0.25)} {...inkLine(2.2)} />
          </g>
        )}
        {L.cape && <><circle cx="76" cy={sy + 6} r="4.4" fill={trim} {...inkLine(1.8)} /><circle cx="124" cy={sy + 6} r="4.4" fill={trim} {...inkLine(1.8)} /></>}
        <Emblem L={L} card={card} sy={sy} />
        {/* neck with the sternocleidomastoid and trapezius lines */}
        <path d={build === 'hulk' ? 'M84 92 L82 122 Q100 132 118 122 L116 92 Z' : 'M88 94 L87 124 Q100 131 113 124 L112 94 Z'} fill={L.head === 'open' || L.head === 'visor' || L.head === 'horned' || L.head === 'antler' || L.head === 'magneto' || L.head === 'rock' || L.head === 'tree' || L.head === 'flame' || L.head === 'skull' || L.head === 'titan' ? skin : mask} {...inkLine(2.2)} />
        <path d="M91 100 L97 122 M109 100 L103 122" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="0.9" />
        <path d="M87 104 Q100 112 113 104 L113 96 Q100 104 87 96 Z" fill="#000000" opacity="0.35" />
        {f.has('necklace') && <path d="M84 124 Q100 140 116 124" fill="none" stroke={trim} strokeWidth="2.6" strokeDasharray="2.2 1.8" />}
        <g transform={headT}>
          <HeadArt L={L} skin={skin} mask={mask} trim={trim} uid={uid} />
        </g>
        <PropFront prop={L.prop ?? 'none'} color={L.propColor ?? SILVER} trim={trim} suit={L.suit} suit2={suit2} skin={skin} build={build} uid={uid} />
      </g>

      {/* lighting over the whole figure: shadow side, cross-hatching, rim and key light */}
      <g mask={url('figmask')}>
        <rect width="200" height="200" fill={url('shade')} />
        <path d="M118 40 C150 80 170 140 170 210 L210 210 L210 40 Z" fill={url('hatch')} opacity="0.35" />
        <path d="M140 110 C160 140 172 170 176 210 L210 210 L210 110 Z" fill={url('xhatch')} opacity="0.3" />
        <rect width="200" height="200" fill={url('floor')} />
      </g>
      <use href={`#${id('fig')}`} filter={url('rim')} />
      <use href={`#${id('fig')}`} filter={url('key')} />
      </g>

      <g filter={url('bloom')}><Fx kind={L.fx ?? 'none'} color={fxColor} seed={seed} uid={uid} layer="front" /></g>
      <rect width="200" height="200" fill={url('vig')} />
    </svg>
  );
}

/** A night skyline behind the hero: buildings with a few lit windows. */
function Skyline({ seed, color, lit }: { seed: number; color: string; lit: string }) {
  const towers: ReactNode[] = [];
  let x = -4;
  let i = 0;
  while (x < 204) {
    const w = 10 + ((seed >>> (i % 20)) % 4) * 5;
    const h = 30 + (((seed >>> ((i + 7) % 20)) * 13 + i * 29) % 70);
    const top = 200 - 40 - h;
    towers.push(<rect key={i} x={x} y={top} width={w} height={h + 40} fill={color} />);
    for (let wy = top + 5; wy < 186; wy += 7) {
      for (let wx = x + 2.5; wx < x + w - 2; wx += 4.5) {
        if (((seed >>> ((Math.round(wx * 3 + wy) | 0) % 24)) & 7) === 0) towers.push(<rect key={`${i}-${wx}-${wy}`} x={wx} y={wy} width="1.6" height="2.2" fill={lit} opacity="0.55" />);
      }
    }
    x += w + 1 + (i % 3);
    i++;
  }
  return <g>{towers}</g>;
}

/** Muscle definition drawn over the suit or skin: trapezius, deltoids, chest and abdomen. */
function Anatomy({ sy, build, bare }: { sy: number; build: Build; bare: boolean }) {
  const w = build === 'hulk' ? 1.3 : build === 'broad' ? 1.12 : build === 'slim' ? 0.86 : 1;
  const x = (d: number) => 100 + d * w;
  const line = { fill: 'none', stroke: INK, strokeLinecap: 'round' as const };
  return (
    <g>
      {/* trapezius slope and deltoid caps */}
      <path d={`M${x(-14)} ${sy - 2} Q${x(-30)} ${sy + 2} ${x(-46)} ${sy + 8} M${x(14)} ${sy - 2} Q${x(30)} ${sy + 2} ${x(46)} ${sy + 8}`} {...line} strokeWidth="1.1" strokeOpacity="0.45" />
      <path d={`M${x(-48)} ${sy + 10} C${x(-60)} ${sy + 22} ${x(-62)} ${sy + 40} ${x(-58)} ${sy + 58} M${x(48)} ${sy + 10} C${x(60)} ${sy + 22} ${x(62)} ${sy + 40} ${x(58)} ${sy + 58}`} {...line} strokeWidth="1.3" strokeOpacity="0.5" />
      {/* pectorals with the shadow under them */}
      <path d={`M${x(-40)} ${sy + 30} C${x(-30)} ${sy + 46} ${x(-10)} ${sy + 48} ${x(0)} ${sy + 40} C${x(10)} ${sy + 48} ${x(30)} ${sy + 46} ${x(40)} ${sy + 30}`} {...line} strokeWidth="1.4" strokeOpacity={bare ? 0.7 : 0.45} />
      <path d={`M${x(-38)} ${sy + 33} C${x(-28)} ${sy + 50} ${x(-10)} ${sy + 52} ${x(0)} ${sy + 44} C${x(10)} ${sy + 52} ${x(28)} ${sy + 50} ${x(38)} ${sy + 33} L${x(36)} ${sy + 40} C${x(26)} ${sy + 56} ${x(10)} ${sy + 58} ${x(0)} ${sy + 50} C${x(-10)} ${sy + 58} ${x(-26)} ${sy + 56} ${x(-36)} ${sy + 40} Z`} fill="#000000" opacity="0.22" />
      <path d={`M${x(0)} ${sy + 6} L${x(0)} ${sy + 40}`} {...line} strokeWidth="0.9" strokeOpacity="0.35" />
      {bare && <path d={`M${x(0)} ${sy + 50} L${x(0)} 210 M${x(-14)} ${sy + 64} Q${x(-7)} ${sy + 68} ${x(-1)} ${sy + 64} M${x(1)} ${sy + 64} Q${x(7)} ${sy + 68} ${x(14)} ${sy + 64} M${x(-13)} ${sy + 80} Q${x(-7)} ${sy + 83} ${x(-1)} ${sy + 80} M${x(1)} ${sy + 80} Q${x(7)} ${sy + 83} ${x(13)} ${sy + 80}`} {...line} strokeWidth="1.1" strokeOpacity="0.55" />}
      {/* collarbones */}
      <path d={`M${x(-8)} ${sy + 4} Q${x(-20)} ${sy + 10} ${x(-32)} ${sy + 8} M${x(8)} ${sy + 4} Q${x(20)} ${sy + 10} ${x(32)} ${sy + 8}`} {...line} strokeWidth="0.9" strokeOpacity={bare ? 0.5 : 0.25} />
    </g>
  );
}

// ───────────────────────── parts ─────────────────────────

function TorsoPattern({ torso, suit, suit2, trim, skin, sy }: { torso: Torso; suit: string; suit2: string; trim: string; skin: string; sy: number }) {
  const line = { fill: 'none', stroke: INK, strokeWidth: 1.6, strokeOpacity: 0.7, strokeLinecap: 'round' as const };
  switch (torso) {
    case 'yoke': return <path d={`M-10 ${sy - 20} L210 ${sy - 20} L210 ${sy + 24} Q100 ${sy + 46} -10 ${sy + 24} Z`} fill={suit2} />;
    case 'sides': return <><path d="M-10 130 L58 136 L72 210 L-10 210 Z" fill={suit2} /><path d="M210 130 L142 136 L128 210 L210 210 Z" fill={suit2} /></>;
    case 'v': return <path d={`M80 ${sy - 4} L100 ${sy + 40} L120 ${sy - 4} Z`} fill={suit2} />;
    case 'center': return <path d="M86 110 L114 110 L110 210 L90 210 Z" fill={suit2} />;
    case 'split': return <path d="M100 100 L100 210 L-10 210 L-10 100 Z" fill={suit2} />;
    case 'jacket': return <><path d={`M84 ${sy - 4} L100 210 L116 ${sy - 4} Z`} fill={suit2} /><path d={`M84 ${sy - 4} L94 168 M116 ${sy - 4} L106 168`} {...line} /></>;
    case 'robe': return <><path d={`M78 ${sy} L118 210 L104 210 L70 ${sy + 6} Z`} fill={trim} opacity="0.9" /><path d={`M122 ${sy} L96 180`} {...line} /></>;
    case 'stripes': return <>{[0, 1, 2, 3].map((i) => <rect key={i} x="-10" y={182 + i * 7} width="220" height="3.5" fill={i % 2 ? '#ffffff' : suit2} />)}<rect x="-10" y="176" width="220" height="3" fill={suit2} /></>;
    case 'armor': return (
      <>
        <ellipse cx="58" cy={sy + 14} rx="22" ry="14" fill={trim} opacity="0.85" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="142" cy={sy + 14} rx="22" ry="14" fill={trim} opacity="0.85" stroke={INK} strokeWidth="1.6" />
        <path d={`M70 ${sy + 34} Q100 ${sy + 46} 130 ${sy + 34} M74 ${sy + 56} Q100 ${sy + 66} 126 ${sy + 56} M100 ${sy + 10} L100 210`} {...line} />
      </>
    );
    case 'bare': case 'rock': case 'bark': return (
      <>
        <path d={`M70 ${sy + 34} Q86 ${sy + 46} 100 ${sy + 34} Q114 ${sy + 46} 130 ${sy + 34}`} {...line} />
        <path d={`M100 ${sy + 36} L100 210 M86 ${sy + 60} Q92 ${sy + 64} 98 ${sy + 60} M102 ${sy + 60} Q108 ${sy + 64} 114 ${sy + 60}`} {...line} />
        {torso === 'rock' && Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${20 + (i % 5) * 40 + (i > 4 ? 18 : 0)} ${sy + 10 + Math.floor(i / 5) * 30} l14 -6 l12 8 l-4 14 l-16 2 z`} fill={dark(skin, 0.15)} stroke={INK} strokeWidth="1.4" />)}
        {torso === 'bark' && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${30 + i * 18} ${sy + 4} q6 30 -2 ${60 + (i % 3) * 14}`} fill="none" stroke={dark(skin, 0.45)} strokeWidth="2.2" />)}
      </>
    );
    case 'web': return (
      <>
        <path d="M-10 136 L60 140 L74 210 L-10 210 Z M210 136 L140 140 L126 210 L210 210 Z" fill={suit2} />
        <g stroke={INK} strokeWidth="0.9" strokeOpacity="0.75" fill="none">
          {[-60, -30, 0, 30, 60].map((a) => <path key={a} d={`M100 ${sy + 30} L${100 + Math.sin((a * Math.PI) / 180) * 120} ${sy + 30 - Math.cos((a * Math.PI) / 180) * 60}`} />)}
          {[18, 32, 46].map((r) => <path key={r} d={`M${100 - r * 1.6} ${sy + 30 - r * 0.2} Q100 ${sy + 30 - r * 0.7} ${100 + r * 1.6} ${sy + 30 - r * 0.2}`} />)}
        </g>
      </>
    );
    default: return null;
  }
}

function Emblem({ L, card, sy }: { L: ComicLook; card: HeroCard; sy: number }) {
  const e = L.emblem ?? 'none';
  const c = L.emblemColor ?? '#ffffff';
  const cx = 100;
  const cy = Math.min(166, sy + 40);
  const stroke = { stroke: INK, strokeWidth: 1.8, strokeLinejoin: 'round' as const };
  switch (e) {
    case 'star': return <path d={star(cx, cy, 13)} fill={c} {...stroke} />;
    case 'arc': return <><circle cx={cx} cy={cy} r="11" fill={INK} /><circle cx={cx} cy={cy} r="8" fill={c} /><circle cx={cx} cy={cy} r="15" fill={c} opacity="0.35" /><circle cx={cx} cy={cy} r="3.5" fill="#fff" /></>;
    case 'spider': return (
      <g stroke={c} strokeWidth="1.8" fill={c} strokeLinecap="round">
        <ellipse cx={cx} cy={cy - 4} rx="3.4" ry="4" /><ellipse cx={cx} cy={cy + 5} rx="4.4" ry="6.4" />
        {[-1, 1].map((s) => <path key={s} fill="none" d={`M${cx} ${cy - 2} l${s * 9} -9 l${s * 4} -6 M${cx} ${cy} l${s * 11} -3 l${s * 5} -7 M${cx} ${cy + 3} l${s * 11} 4 l${s * 4} 8 M${cx} ${cy + 6} l${s * 8} 9 l${s * 2} 8`} />)}
      </g>
    );
    case 'bolt': return <path d={`M${cx + 3} ${cy - 15} L${cx - 8} ${cy + 2} L${cx - 1} ${cy + 2} L${cx - 4} ${cy + 15} L${cx + 8} ${cy - 3} L${cx + 1} ${cy - 3} Z`} fill={c} {...stroke} />;
    case 'hourglass': return <path d={`M${cx - 8} ${cy - 9} L${cx + 8} ${cy - 9} L${cx} ${cy} L${cx + 8} ${cy + 9} L${cx - 8} ${cy + 9} L${cx} ${cy} Z`} fill={c} {...stroke} />;
    case 'moon': return <path d={`M${cx + 6} ${cy - 13} A13 13 0 1 0 ${cx + 6} ${cy + 13} A10 10 0 1 1 ${cx + 6} ${cy - 13} Z`} fill={c} {...stroke} />;
    case 'four': return <><circle cx={cx} cy={cy} r="12" fill="none" stroke={c} strokeWidth="3" /><text x={cx} y={cy + 6} textAnchor="middle" fontSize="17" fontWeight="900" fontFamily="Impact, 'Arial Black', sans-serif" fill={c}>4</text></>;
    case 'x': return <><circle cx={cx} cy={cy} r="12" fill={INK} stroke={c} strokeWidth="2" /><path d={`M${cx - 7} ${cy - 7} L${cx + 7} ${cy + 7} M${cx + 7} ${cy - 7} L${cx - 7} ${cy + 7}`} stroke={c} strokeWidth="4" strokeLinecap="round" /></>;
    case 'gem': case 'diamond': return <path d={`M${cx} ${cy - 13} L${cx + 11} ${cy} L${cx} ${cy + 13} L${cx - 11} ${cy} Z`} fill={c} {...stroke} />;
    case 'discs': return <>{[-1, 1].map((s) => [0, 1, 2].map((r) => <circle key={`${s}${r}`} cx={cx + s * 12} cy={cy - 12 + r * 13} r="5" fill={c} stroke={INK} strokeWidth="1.4" />))}</>;
    case 'skull': return <><path d={`M${cx - 10} ${cy - 2} C${cx - 10} ${cy - 16} ${cx + 10} ${cy - 16} ${cx + 10} ${cy - 2} L${cx + 6} ${cy + 4} L${cx + 6} ${cy + 10} L${cx - 6} ${cy + 10} L${cx - 6} ${cy + 4} Z`} fill={c} {...stroke} /><circle cx={cx - 4} cy={cy - 3} r="2.6" fill={INK} /><circle cx={cx + 4} cy={cy - 3} r="2.6" fill={INK} /></>;
    case 'eye': return <><path d={`M${cx - 13} ${cy} Q${cx} ${cy - 12} ${cx + 13} ${cy} Q${cx} ${cy + 12} ${cx - 13} ${cy} Z`} fill={GOLD} {...stroke} /><circle cx={cx} cy={cy} r="5" fill={c} stroke={INK} strokeWidth="1.4" /></>;
    case 'claw': return <path d={`M${cx - 12} ${cy - 10} l4 20 M${cx} ${cy - 13} l0 24 M${cx + 12} ${cy - 10} l-4 20`} stroke={c} strokeWidth="3.2" strokeLinecap="round" />;
    case 'triangle': return <path d={`M${cx} ${cy - 12} L${cx + 12} ${cy + 9} L${cx - 12} ${cy + 9} Z`} fill={c} {...stroke} />;
    case 'circle': return <circle cx={cx} cy={cy} r="10" fill={c} {...stroke} />;
    case 'ring': return <circle cx={cx} cy={cy} r="10" fill="none" stroke={c} strokeWidth="4" />;
    case 'bird': return <path d={`M${cx - 16} ${cy - 6} Q${cx - 6} ${cy - 2} ${cx} ${cy + 8} Q${cx + 6} ${cy - 2} ${cx + 16} ${cy - 6} Q${cx + 6} ${cy + 2} ${cx} ${cy + 14} Q${cx - 6} ${cy + 2} ${cx - 16} ${cy - 6} Z`} fill={c} {...stroke} />;
    case 'a': return <text x={cx} y={cy + 7} textAnchor="middle" fontSize="20" fontWeight="900" fontFamily="Impact, sans-serif" fill={c}>A</text>;
    case 'icon': {
      const Icon = heroIcon(card);
      return (
        <g>
          <circle cx={cx} cy={cy} r="14" fill={dark(L.suit, 0.45)} stroke={L.trim ?? c} strokeWidth="2.2" />
          <Icon x={cx - 9} y={cy - 9} width={18} height={18} color={c} strokeWidth={2.4} />
        </g>
      );
    }
    default: return null;
  }
}

function BackHair({ L }: { L: ComicLook }) {
  const shape = BackHairShape({ L });
  if (!shape) return null;
  return shape;
}

function BackHairShape({ L }: { L: ComicLook }) {
  if (L.head !== 'open' && L.head !== 'visor' && L.head !== 'horned' && L.head !== 'antler') return null;
  const c = L.hair ?? '#2a211c';
  const s = L.hairStyle ?? 'short';
  const k = inkLine(2.6);
  if (s === 'long' || s === 'braids') return <path d="M76 66 C70 96 70 124 76 140 L92 134 C86 116 86 96 86 80 Z M124 66 C130 96 130 124 124 140 L108 134 C114 116 114 96 114 80 Z" fill={c} {...k} />;
  if (s === 'flowing') return <path d="M78 60 C56 86 52 130 62 160 C72 150 80 132 84 104 Z M122 60 C144 86 148 130 138 160 C128 150 120 132 116 104 Z" fill={c} {...k} />;
  if (s === 'bob') return <path d="M76 66 C70 90 72 106 80 112 L88 104 C84 92 84 80 86 74 Z M124 66 C130 90 128 106 120 112 L112 104 C116 92 116 80 114 74 Z" fill={c} {...k} />;
  if (s === 'bun') return <circle cx="100" cy="44" r="9" fill={c} {...k} />;
  return null;
}

function Hair({ L }: { L: ComicLook }) {
  return <g><HairShape L={L} />{L.hairStyle !== 'bald' && <><path d="M104 46 C118 48 126 60 124 82 L120 70 C117 60 111 55 104 52 Z" fill="#000000" opacity="0.32" /><path d="M82 70 Q86 56 98 50" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.3" strokeLinecap="round" /></>}</g>;
}

function HairShape({ L }: { L: ComicLook }) {
  const c = L.hair ?? '#2a211c';
  const s = L.hairStyle ?? 'short';
  const k = inkLine(2.6);
  const hi = <><path d="M86 56 Q96 50 108 52" fill="none" stroke="#fff" strokeOpacity="0.32" strokeWidth="1.6" strokeLinecap="round" /><path d="M84 62 Q90 52 100 50 M90 64 Q96 54 106 52 M108 52 Q116 56 120 66 M96 58 Q104 52 114 56" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="0.7" /></>;
  switch (s) {
    case 'bald': return <path d="M86 58 Q94 53 104 54" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.6" strokeLinecap="round" />;
    case 'swept': return <><path d="M78 80 C74 56 90 44 108 46 C122 48 126 62 122 78 C118 66 108 60 96 62 C88 64 84 70 78 80 Z" fill={c} {...k} /><path d="M96 50 C88 54 84 62 84 70" fill="none" stroke={INK} strokeWidth="1.4" />{hi}</>;
    case 'slick': return <><path d="M78 80 C76 56 88 46 100 46 C112 46 124 56 122 80 L118 64 C112 58 106 56 100 58 C94 56 88 58 82 64 Z" fill={c} {...k} /><path d="M100 48 L100 58" stroke={INK} strokeWidth="1.2" />{hi}</>;
    case 'messy': return <path d="M76 82 L74 66 L80 68 L78 54 L86 58 L88 46 L96 52 L102 42 L106 52 L114 46 L116 56 L124 54 L122 66 L127 66 L124 82 C120 70 112 62 100 62 C88 62 80 70 76 82 Z" fill={c} {...k} />;
    case 'spiky': return <path d="M77 80 L70 60 L82 62 L80 46 L92 54 L96 38 L104 52 L114 40 L116 56 L130 50 L122 66 L128 76 L123 80 C120 68 112 62 100 62 C88 62 80 68 77 80 Z" fill={c} {...k} />;
    case 'curly': return <>{[[80, 66], [86, 56], [96, 51], [106, 51], [115, 56], [120, 66]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7.5" fill={c} {...inkLine(2)} />)}</>;
    case 'bun': return <><path d={HEAD_TOP} fill={c} {...k} />{hi}</>;
    case 'braids': return <><path d={HEAD_TOP} fill={c} {...k} /><path d="M86 52 L84 64 M94 49 L93 62 M106 49 L107 62 M114 52 L116 64" stroke={INK} strokeWidth="1.3" /></>;
    case 'flowing': case 'long': case 'bob': return <><path d="M77 84 C74 58 88 46 100 46 C112 46 126 58 123 84 C118 70 112 62 104 60 C98 66 88 70 77 84 Z" fill={c} {...k} />{hi}</>;
    default: return <><path d={HEAD_TOP} fill={c} {...k} />{hi}</>;
  }
}

function Eyes({ kind, color, y = 80 }: { kind: ComicLook['eyes']; color?: string; y?: number }) {
  switch (kind) {
    case 'none': return null;
    case 'lens': return <><path d={`M82.5 ${y - 3} Q90 ${y - 8} 97.5 ${y} Q90 ${y + 4.5} 82.5 ${y - 3} Z`} fill={color ?? '#f4f7ff'} {...inkLine(2.2)} /><path d={`M117.5 ${y - 3} Q110 ${y - 8} 102.5 ${y} Q110 ${y + 4.5} 117.5 ${y - 3} Z`} fill={color ?? '#f4f7ff'} {...inkLine(2.2)} /></>;
    case 'white': return <><path d={`M84 ${y - 3} L97 ${y + 1} L86 ${y + 3} Z`} fill={color ?? '#ffffff'} {...inkLine(1.6)} /><path d={`M116 ${y - 3} L103 ${y + 1} L114 ${y + 3} Z`} fill={color ?? '#ffffff'} {...inkLine(1.6)} /></>;
    case 'glow': case 'slit': return (
      <>
        <path d={`M84 ${y - 2} L97 ${y + 1} L85 ${y + 3} Z M116 ${y - 2} L103 ${y + 1} L115 ${y + 3} Z`} fill={color ?? '#ffffff'} stroke={INK} strokeWidth="1.2" />
        <ellipse cx="91" cy={y} rx="8" ry="4" fill={color ?? '#ffffff'} opacity="0.35" /><ellipse cx="109" cy={y} rx="8" ry="4" fill={color ?? '#ffffff'} opacity="0.35" />
      </>
    );
    default: return (
      <>
        <path d={`M83 ${y - 3} Q91 ${y - 7} 98 ${y - 2} L98 ${y + 2} Q91 ${y + 3.5} 83 ${y + 1.5} Z M117 ${y - 3} Q109 ${y - 7} 102 ${y - 2} L102 ${y + 2} Q109 ${y + 3.5} 117 ${y + 1.5} Z`} fill="#000000" opacity="0.28" />
        <path d={`M85 ${y} Q91 ${y - 2.6} 97 ${y} Q91 ${y + 1.8} 85 ${y} Z M103 ${y} Q109 ${y - 2.6} 115 ${y} Q109 ${y + 1.8} 103 ${y} Z`} fill="#efe9e2" />
        <circle cx="91.5" cy={y - 0.2} r="1.55" fill={color ?? '#3a2a1e'} /><circle cx="108.5" cy={y - 0.2} r="1.55" fill={color ?? '#3a2a1e'} />
        <circle cx="91.5" cy={y - 0.2} r="0.65" fill={INK} /><circle cx="108.5" cy={y - 0.2} r="0.65" fill={INK} />
        <path d={`M84.5 ${y + 0.2} Q91 ${y - 3.4} 97.5 ${y - 0.2} M102.5 ${y - 0.2} Q109 ${y - 3.4} 115.5 ${y + 0.2}`} fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
        <path d={`M86 ${y + 2.4} Q91 ${y + 3.6} 96 ${y + 2.2} M104 ${y + 2.2} Q109 ${y + 3.6} 114 ${y + 2.4}`} fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="0.7" />
      </>
    );
  }
}

/** Brows, nose, lips, cheekbones and jaw for an open face, lit from the upper left. */
function FaceLines({ villain = false, skin = SKIN.fair }: { villain?: boolean; skin?: string }) {
  const shadow = dark(skin, 0.42);
  return (
    <g strokeLinecap="round">
      <path d={villain ? 'M83 73 Q90 72 98 76.5 L98 78 Q90 75 83 75 Z M117 73 Q110 72 102 76.5 L102 78 Q110 75 117 75 Z' : 'M83 75 Q90 71.5 98 74.6 L98 76.2 Q90 73.8 83 76.6 Z M117 75 Q110 71.5 102 74.6 L102 76.2 Q110 73.8 117 76.6 Z'} fill={INK} />
      <path d="M100 79 C99.4 85 97.6 89.5 96.2 92.4 Q99 94.6 103.4 93.2 L101.8 91.6 C101.6 87.4 101 83 100 79 Z" fill={shadow} opacity="0.55" />
      <path d="M96.8 93.2 Q98.2 94.4 99.4 93.6 M100.8 93.6 Q102 94.4 103.4 93.2" fill="none" stroke={INK} strokeWidth="0.9" />
      <path d="M92.6 99.4 Q96.6 97.6 100 98.6 Q103.4 97.6 107.4 99.4 Q100 100.4 92.6 99.4 Z" fill={shadow} opacity="0.7" />
      <path d={villain ? 'M92.6 99.8 Q100 98.6 107.4 99.8' : 'M92.6 99.6 Q100 101 107.4 99.6'} fill="none" stroke={INK} strokeWidth="1.15" />
      <path d="M95.4 102.4 Q100 104 104.6 102.4" fill="none" stroke={light(skin, 0.5)} strokeOpacity="0.6" strokeWidth="0.9" />
      <path d="M96.4 105.6 Q100 106.8 103.6 105.6" fill="none" stroke={shadow} strokeOpacity="0.55" strokeWidth="0.9" />
      <path d="M83.4 88 Q86 94 91 96.4 M116.6 88 Q114 94 109 96.4" fill="none" stroke={shadow} strokeOpacity="0.5" strokeWidth="0.9" />
      <path d="M80.6 90 C83 100 90 106.6 100 108" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.4" />
    </g>
  );
}

function HeadArt({ L, skin, mask, trim, uid }: { L: ComicLook; skin: string; mask: string; trim: string; uid: string }) {
  const f = new Set(L.features ?? []);
  const skinF = `url(#skin${uid})`;
  const maskF = `url(#mask${uid})`;
  const k = inkLine(3);
  // Face modelling: shadow side with cross-hatching, cheek hollows, brow and forehead highlights.
  const shadeFace = (
    <g>
      <path d="M107 52 C118 57 123 69 121 84 L119.6 92 C116.6 101 109.6 107 100 108 C106.6 102.4 111.6 95 112.6 86 C113.6 76 112.6 63 107 52 Z" fill={dark(skin, 0.5)} opacity="0.5" />
      <path d="M107 52 C118 57 123 69 121 84 L119.6 92 C116.6 101 109.6 107 100 108 C106.6 102.4 111.6 95 112.6 86 C113.6 76 112.6 63 107 52 Z" fill={`url(#hatch${uid})`} opacity="0.45" />
      <path d="M84.6 86 Q87.6 95 93.4 98.6 M115.4 86 Q112.4 95 106.6 98.6" fill="none" stroke={dark(skin, 0.45)} strokeOpacity="0.55" strokeWidth="1.2" />
      <path d="M86 84 Q88.6 90 92.6 92" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.6" />
      <ellipse cx="93" cy="62" rx="8" ry="3.6" fill="#ffffff" opacity="0.16" />
      <path d="M99.4 78 L98.6 88" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M82 100 C88 106 94 108.6 100 108.8 C106 108.6 112 106 118 100 C112 104 106 106 100 106.2 C94 106 88 104 82 100 Z" fill="#000000" opacity="0.18" />
    </g>
  );
  const ears = <><ellipse cx="79" cy="83" rx="4" ry="6" fill={skin} {...inkLine(2)} /><ellipse cx="121" cy="83" rx="4" ry="6" fill={skin} {...inkLine(2)} /></>;

  const open = (
    <>
      {f.has('pointy') ? <><path d="M80 80 L68 70 L80 90 Z" fill={skin} {...inkLine(2)} /><path d="M120 80 L132 70 L120 90 Z" fill={skin} {...inkLine(2)} /></> : ears}
      <path d={FACE} fill={skinF} {...k} />
      {shadeFace}
      {f.has('markings') && <path d="M86 62 L92 78 M114 62 L108 78 M100 52 L100 64 M84 92 Q90 98 88 106" fill="none" stroke="#b3121f" strokeWidth="2.2" strokeLinecap="round" />}
      {f.has('scales') && <g fill="none" stroke={dark(skin, 0.4)} strokeWidth="1.2">{[0, 1, 2].map((i) => <path key={i} d={`M${84 + i * 6} ${96 + i * 2} q3 -3 6 0`} />)}</g>}
      {f.has('tattoo') && <path d="M88 56 Q100 50 112 56 M92 52 L94 60 M100 50 L100 58 M108 52 L106 60" fill="none" stroke={dark(skin, 0.5)} strokeWidth="1.6" />}
      {f.has('plate') && <path d="M100 51 C112 51 121 59 121 76 L120 88 L106 80 L104 60 Z" fill={SILVER} {...inkLine(2)} />}
      <Eyes kind={L.eyes ?? 'normal'} color={L.eyeColor} />
      <FaceLines skin={skin} />
      {f.has('beard') && <path d={BEARD} fill={L.hair ?? '#2a211c'} {...inkLine(2)} />}
      {f.has('goatee') && <path d={GOATEE} fill={L.hair ?? '#2a211c'} {...inkLine(1.6)} />}
      {f.has('eyepatch') && <><path d="M80 70 L122 84" stroke={INK} strokeWidth="1.6" /><ellipse cx="91" cy="80" rx="7" ry="5.5" fill={INK} /></>}
      {f.has('glasses') && <g fill="#bfe6ff" fillOpacity="0.35" stroke={INK} strokeWidth="1.6"><circle cx="91" cy="80" r="6" /><circle cx="109" cy="80" r="6" /><path d="M97 80 L103 80" /></g>}
      {f.has('goggles') && <g><path d="M78 78 L122 78" stroke={INK} strokeWidth="5" /><ellipse cx="91" cy="79" rx="8" ry="5.5" fill="#d3202c" {...inkLine(1.8)} /><ellipse cx="109" cy="79" rx="8" ry="5.5" fill="#d3202c" {...inkLine(1.8)} /></g>}
      {f.has('mouthmask') && <path d="M81 88 C82 100 90 107 100 108 C110 107 118 100 119 88 Z" fill={L.suit2 ?? INK} {...inkLine(2)} />}
      <Hair L={L} />
      {f.has('tiara') && <path d="M82 66 L90 60 L100 50 L110 60 L118 66 L110 64 L100 58 L90 64 Z" fill={L.trim ?? RED} {...inkLine(1.8)} />}
      {f.has('antennae') && <path d="M92 52 Q86 36 78 32 M108 52 Q114 36 122 32" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />}
      {f.has('fins') && <><path d="M80 66 L66 56 L80 74 Z" fill={dark(skin, 0.2)} {...inkLine(2)} /><path d="M120 66 L134 56 L120 74 Z" fill={dark(skin, 0.2)} {...inkLine(2)} /></>}
    </>
  );

  switch (L.head) {
    case 'open': return open;
    case 'visor': return (
      <>
        {ears}
        <path d={FACE} fill={skinF} {...k} />
        {shadeFace}
        <FaceLines skin={skin} />
        <Hair L={L} />
        <path d="M78 70 L122 70 L122 86 L78 86 Z" fill={mask} {...inkLine(2.4)} />
        <path d="M82 74 L118 74 L116 82 L84 82 Z" fill={L.eyeColor ?? '#ff3b3b'} stroke={INK} strokeWidth="1.2" />
        <path d="M84 76 L116 76" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.4" />
      </>
    );
    case 'cowl': {
      const jaw = f.has('letterA') || f.has('horns') || L.eyes === 'normal';
      return (
        <>
          {f.has('ears') && <><path d="M80 62 L80 40 L92 54 Z" fill={mask} {...inkLine(2.4)} /><path d="M120 62 L120 40 L108 54 Z" fill={mask} {...inkLine(2.4)} /></>}
          {f.has('horns') && <><path d="M84 56 C80 46 82 38 86 32 C88 42 92 48 94 52 Z" fill={mask} {...inkLine(2.2)} /><path d="M116 56 C120 46 118 38 114 32 C112 42 108 48 106 52 Z" fill={mask} {...inkLine(2.2)} /></>}
          <path d="M78 80 C76 56 88 47 100 47 C112 47 124 56 122 80 L120 92 C118 102 110 109 100 110 C90 109 82 102 80 92 Z" fill={maskF} {...k} />
          {jaw && <path d="M84 92 C86 102 92 108 100 108 C108 108 114 102 116 92 C110 95 106 96 100 96 C94 96 90 95 84 92 Z" fill={skin} {...inkLine(2)} />}
          {jaw && <path d="M94 101 Q100 103 106 101" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />}
          <path d="M112 54 C122 66 123 84 118 98 C114 104 110 107 104 109 C112 98 116 86 116 74 C116 66 114 60 112 54 Z" fill="#000" opacity="0.3" />
          <path d="M112 54 C122 66 123 84 118 98 C114 104 110 107 104 109 C112 98 116 86 116 74 C116 66 114 60 112 54 Z" fill={`url(#hatch${uid})`} opacity="0.4" />
          {f.has('web') && <g stroke={INK} strokeWidth="0.9" strokeOpacity="0.8" fill="none">{[-60, -30, 0, 30, 60].map((a) => <path key={a} d={`M100 84 L${100 + Math.sin((a * Math.PI) / 180) * 34} ${84 - Math.cos((a * Math.PI) / 180) * 38}`} />)}{[10, 18, 26].map((r) => <path key={r} d={`M${100 - r} ${84 - r * 0.5} Q100 ${84 - r * 1.15} ${100 + r} ${84 - r * 0.5}`} />)}<path d="M100 84 L100 110 M100 84 L82 104 M100 84 L118 104" /></g>}
          {f.has('patches') && <><ellipse cx="90" cy="79" rx="10" ry="8" fill={INK} /><ellipse cx="110" cy="79" rx="10" ry="8" fill={INK} /></>}
          {f.has('fins') && <><path d="M86 74 L64 50 L80 54 L74 40 L94 66 Z" fill={INK} /><path d="M114 74 L136 50 L120 54 L126 40 L106 66 Z" fill={INK} /></>}
          {f.has('letterA') && <path d="M100 52 L94 66 L97 66 L98 63 L102 63 L103 66 L106 66 Z" fill="#ffffff" stroke={INK} strokeWidth="1" />}
          {f.has('wings') && <><path d="M81 70 Q74 64 70 60 Q73 66 72 68 Q75 70 81 76 Z" fill="#eef1f6" {...inkLine(1.4)} /><path d="M119 70 Q126 64 130 60 Q127 66 128 68 Q125 70 119 76 Z" fill="#eef1f6" {...inkLine(1.4)} /></>}
          <Eyes kind={L.eyes === 'normal' ? 'normal' : L.eyes ?? 'white'} color={L.eyeColor} />
          {L.eyes === 'normal' && <path d="M84 74 L97 75.5 M116 74 L103 75.5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />}
          <path d="M86 54 Q96 49 108 51" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    }
    case 'helmet': return (
      <>
        {f.has('antennae') && <path d="M88 54 Q80 34 70 30 M112 54 Q120 34 130 30" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />}
        <path d="M76 80 C74 54 88 45 100 45 C112 45 126 54 124 80 L122 96 C120 104 112 111 100 112 C88 111 80 104 78 96 Z" fill={maskF} {...k} />
        {f.has('bubble') ? (
          <path d="M80 70 C82 62 118 62 120 70 L118 96 C112 106 88 106 82 96 Z" fill={L.plate ?? '#2c2d35'} {...inkLine(2.2)} />
        ) : (
          <path d="M83 66 C90 62 110 62 117 66 L116 92 C112 102 106 106 100 106 C94 106 88 102 84 92 Z" fill={L.plate ?? GOLD} {...inkLine(2.2)} />
        )}
        <path d="M84 77 L97 80 L86 83 Z M116 77 L103 80 L114 83 Z" fill={L.eyeColor ?? '#e6fbff'} stroke={INK} strokeWidth="1.2" />
        <ellipse cx="91" cy="80" rx="9" ry="4.5" fill={L.eyeColor ?? '#e6fbff'} opacity="0.4" /><ellipse cx="109" cy="80" rx="9" ry="4.5" fill={L.eyeColor ?? '#e6fbff'} opacity="0.4" />
        {!f.has('bubble') && <path d="M92 98 L108 98" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />}
        {f.has('mouthguard') && <path d="M86 92 C90 104 110 104 114 92 L112 100 C106 108 94 108 88 100 Z" fill={SILVER} {...inkLine(1.6)} />}
        <path d="M110 50 C120 58 124 72 122 90 C120 100 114 106 108 109 C116 98 118 86 118 74 C118 64 114 56 110 50 Z" fill="#000" opacity="0.22" />
        <path d="M84 54 Q96 48 110 50" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />
      </>
    );
    case 'horned': return (
      <>
        {open}
        <path d="M80 72 C78 58 88 50 100 50 C112 50 122 58 120 72 L114 70 C112 62 106 58 100 58 C94 58 88 62 86 70 Z" fill={mask} {...inkLine(2.4)} />
        <path d="M86 58 C78 40 72 28 62 14 C76 22 88 36 94 52 Z" fill={mask} {...inkLine(2.4)} />
        <path d="M114 58 C122 40 128 28 138 14 C124 22 112 36 106 52 Z" fill={dark(mask, 0.2)} {...inkLine(2.4)} />
        <path d="M88 76 L88 96 M112 76 L112 96" stroke={mask} strokeWidth="3.4" />
      </>
    );
    case 'antler': return (
      <>
        <path d="M100 52 L84 14 L92 40 L74 6 L84 38 L64 16 L82 52 Z" fill={mask} {...inkLine(2)} />
        <path d="M100 52 L116 14 L108 40 L126 6 L116 38 L136 16 L118 52 Z" fill={mask} {...inkLine(2)} />
        <path d="M78 82 C76 56 88 46 100 46 C112 46 124 56 122 82 L118 76 C116 62 110 56 100 56 C90 56 84 62 82 76 Z" fill={mask} {...inkLine(2.4)} />
        {open}
        <path d="M84 70 C90 58 110 58 116 70 C110 62 90 62 84 70 Z" fill={mask} />
      </>
    );
    case 'magneto': return (
      <>
        <path d="M100 30 L106 50 L94 50 Z" fill={mask} {...inkLine(2)} />
        <path d="M76 84 C74 56 88 46 100 46 C112 46 126 56 124 84 L124 104 L114 106 L114 92 C114 84 110 80 100 80 C90 80 86 84 86 92 L86 106 L76 104 Z" fill={mask} {...k} />
        {ears}
        <path d="M86 78 C86 70 92 66 100 66 C108 66 114 70 114 78 L114 92 C114 100 108 106 100 106 C92 106 86 100 86 92 Z" fill={skin} {...inkLine(2.4)} />
        <Eyes kind="normal" y={82} /><path d="M86 77 L97 79 M114 77 L103 79" stroke={INK} strokeWidth="2.4" /><path d="M94 99 Q100 97 106 99" fill="none" stroke={INK} strokeWidth="1.6" />
        <path d="M86 66 L80 56 M114 66 L120 56" stroke={INK} strokeWidth="1.4" />
        <path d="M84 54 Q96 48 110 50" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.4" strokeLinecap="round" />
      </>
    );
    case 'bucket': return (
      <>
        <path d="M72 96 C68 58 84 42 100 42 C116 42 132 58 128 96 L126 112 L74 112 Z" fill={maskF} {...k} />
        <path d="M86 70 C86 66 92 64 100 64 C108 64 114 66 114 70 L114 100 C110 106 90 106 86 100 Z" fill={L.plate ?? skin} {...inkLine(2.2)} />
        <Eyes kind={L.eyes ?? 'normal'} color={L.eyeColor} y={78} /><path d="M86 72 L97 75 M114 72 L103 75" stroke={INK} strokeWidth="2.4" /><path d="M94 96 Q100 94 106 96" fill="none" stroke={INK} strokeWidth="1.6" />
        <path d="M78 60 L122 60" stroke={INK} strokeWidth="1.4" strokeOpacity="0.6" /><path d="M110 46 C124 56 128 74 126 96 L118 104 C122 84 120 66 110 46 Z" fill="#000" opacity="0.22" />
      </>
    );
    case 'hood': return (
      <>
        <path d="M70 110 C64 70 78 40 100 38 C122 40 136 70 130 110 C120 104 112 100 100 100 C88 100 80 104 70 110 Z" fill={L.cape ?? dark(mask, 0.2)} {...k} />
        <path d="M80 80 C78 60 88 52 100 52 C112 52 122 60 120 80 L118 94 C114 102 108 106 100 106 C92 106 86 102 82 94 Z" fill={mask} {...inkLine(2.4)} />
        <path d="M82 92 L118 92 M84 98 L116 98 M86 86 L114 86" stroke={INK} strokeWidth="1" strokeOpacity="0.5" />
        <Eyes kind={L.eyes ?? 'white'} color={L.eyeColor} />
        <path d="M76 70 C80 54 92 46 104 46" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="6" />
      </>
    );
    case 'doom': return (
      <>
        <path d="M70 112 C64 70 78 38 100 36 C122 38 136 70 130 112 C120 106 112 102 100 102 C88 102 80 106 70 112 Z" fill={L.cape ?? '#1f6b3a'} {...k} />
        <path d="M80 72 C80 56 90 50 100 50 C110 50 120 56 120 72 L118 100 C112 106 88 106 82 100 Z" fill={mask} {...inkLine(2.6)} />
        <path d="M84 78 L97 79 L96 83 L85 82 Z M116 78 L103 79 L104 83 L115 82 Z" fill={INK} />
        <circle cx="91" cy="80.5" r="1.8" fill={L.eyeColor ?? '#7dff8a'} /><circle cx="109" cy="80.5" r="1.8" fill={L.eyeColor ?? '#7dff8a'} />
        <path d="M100 82 L100 96 M88 96 L112 96 M92 96 L92 100 M100 96 L100 101 M108 96 L108 100" stroke={INK} strokeWidth="1.6" />
        <path d="M86 58 L84 70 M114 58 L116 70" stroke={INK} strokeWidth="1.2" strokeOpacity="0.6" />
        <path d="M108 52 C118 60 120 76 118 98 L112 102 C116 84 116 66 108 52 Z" fill="#000" opacity="0.2" />
      </>
    );
    case 'dome': return (
      <>
        <circle cx="100" cy="78" r="30" fill="#bfe9ff" fillOpacity="0.2" {...inkLine(2.6)} />
        <g opacity="0.85">{[0, 1, 2, 3].map((i) => <circle key={i} cx={88 + i * 8} cy={78 + (i % 2 ? -6 : 6)} r={9 - i} fill="#7dff9e" opacity="0.45" />)}</g>
        <path d="M80 62 Q90 52 104 52" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8" />
        <path d="M74 104 L126 104 L122 112 L78 112 Z" fill={GOLD} {...inkLine(2)} />
      </>
    );
    case 'skull': return (
      <>
        <path d="M78 78 C76 56 88 48 100 48 C112 48 124 56 122 78 C122 90 118 96 114 100 L112 108 L88 108 L86 100 C82 96 78 90 78 78 Z" fill={skin} {...k} />
        <path d="M84 74 C84 68 96 68 97 76 C96 84 86 84 84 74 Z M116 74 C116 68 104 68 103 76 C104 84 114 84 116 74 Z" fill={INK} />
        <path d="M100 82 L96 92 L104 92 Z" fill={INK} />
        <path d="M90 100 L110 100 M94 98 L94 104 M100 98 L100 104 M106 98 L106 104" stroke={INK} strokeWidth="1.6" />
        <path d="M110 54 C120 62 122 78 118 94 L112 100 C116 84 116 68 110 54 Z" fill="#000" opacity="0.25" />
      </>
    );
    case 'goblin': return (
      <>
        <path d="M80 82 L62 66 L80 92 Z M120 82 L138 66 L120 92 Z" fill={skin} {...inkLine(2)} />
        <path d={FACE} fill={skinF} {...k} />
        {shadeFace}
        <Eyes kind="glow" color={L.eyeColor ?? '#ffe46b'} />
        <path d="M82 72 L97 78 M118 72 L103 78" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M88 96 Q100 106 112 96 Q100 101 88 96 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
        <path d="M100 82 L96 92 L102 92" fill="none" stroke={INK} strokeWidth="1.4" />
        <path d="M74 66 C76 50 88 40 102 40 C112 40 120 34 124 22 C128 40 126 56 124 66 C112 58 90 58 74 66 Z" fill={mask} {...inkLine(2.4)} />
      </>
    );
    case 'symbiote': return (
      <>
        <path d="M70 84 C66 50 84 38 100 38 C116 38 134 50 130 84 C128 100 118 112 100 116 C82 112 72 100 70 84 Z" fill={maskF} {...k} />
        <path d="M74 70 C78 56 92 58 96 74 C92 82 82 80 74 70 Z M126 70 C122 56 108 58 104 74 C108 82 118 80 126 70 Z" fill="#ffffff" {...inkLine(2)} />
        <path d="M78 92 Q100 118 122 92 Q100 104 78 92 Z" fill="#ffffff" {...inkLine(2)} />
        <path d="M82 94 L86 102 L90 96 L94 106 L98 98 L102 106 L106 98 L110 104 L114 96 L118 100" fill="none" stroke={INK} strokeWidth="1.6" />
        <path d="M100 104 C98 116 104 124 96 132" fill="none" stroke="#d3364a" strokeWidth="4" strokeLinecap="round" />
        <path d="M84 46 Q96 40 112 42" fill="none" stroke="#7d8cff" strokeOpacity="0.8" strokeWidth="2.6" strokeLinecap="round" />
      </>
    );
    case 'tree': return (
      <>
        <path d="M84 56 L76 30 L86 42 L88 22 L96 48 Z M114 56 L126 30 L114 42 L114 20 L104 48 Z" fill={dark(skin, 0.2)} {...inkLine(2)} />
        <circle cx="76" cy="28" r="6" fill="#7fd34f" {...inkLine(1.4)} /><circle cx="128" cy="28" r="6" fill="#7fd34f" {...inkLine(1.4)} /><circle cx="88" cy="20" r="5" fill="#7fd34f" {...inkLine(1.4)} />
        <path d="M78 82 C76 56 88 46 100 46 C112 46 124 56 122 82 L118 98 C114 106 108 110 100 110 C92 110 86 106 82 98 Z" fill={skin} {...k} />
        <path d="M84 60 Q86 80 82 96 M92 52 Q94 70 90 104 M108 52 Q106 70 110 104 M116 60 Q114 80 118 96" fill="none" stroke={dark(skin, 0.45)} strokeWidth="1.6" />
        <ellipse cx="91" cy="80" rx="4" ry="4.6" fill="#3a2414" {...inkLine(1.2)} /><ellipse cx="109" cy="80" rx="4" ry="4.6" fill="#3a2414" {...inkLine(1.2)} />
        <circle cx="92" cy="79" r="1.2" fill="#fff" /><circle cx="110" cy="79" r="1.2" fill="#fff" />
        <path d="M93 98 Q100 102 107 98" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </>
    );
    case 'raccoon': return (
      <>
        <path d="M78 62 L74 38 L92 54 Z M122 62 L126 38 L108 54 Z" fill={skin} {...inkLine(2.4)} />
        <path d="M78 64 L77 46 L88 56 Z M122 64 L123 46 L112 56 Z" fill="#f0d8c8" />
        <path d="M76 78 C74 58 88 50 100 50 C112 50 126 58 124 78 C124 92 116 100 110 104 L100 114 L90 104 C84 100 76 92 76 78 Z" fill={skin} {...k} />
        <path d="M80 72 C86 66 96 70 98 80 C92 88 82 84 80 72 Z M120 72 C114 66 104 70 102 80 C108 88 118 84 120 72 Z" fill="#2a2016" />
        <circle cx="90" cy="77" r="3" fill="#fff" /><circle cx="110" cy="77" r="3" fill="#fff" /><circle cx="90.5" cy="77.5" r="1.6" fill={INK} /><circle cx="110.5" cy="77.5" r="1.6" fill={INK} />
        <path d="M88 92 C92 100 108 100 112 92 C108 106 92 106 88 92 Z" fill="#f0e4d8" {...inkLine(1.4)} />
        <ellipse cx="100" cy="94" rx="4" ry="3" fill={INK} />
        <path d="M84 72 L96 76 M116 72 L104 76" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </>
    );
    case 'flame': return (
      <>
        <path d="M74 92 C68 70 76 56 84 50 C82 40 90 30 96 22 C98 34 104 36 108 26 C112 38 120 42 118 54 C126 58 132 72 126 92 C120 106 110 112 100 112 C90 112 80 106 74 92 Z" fill={L.fxColor ?? '#ffcf3a'} {...k} />
        <path d="M80 90 C78 74 84 64 90 60 C92 70 98 70 100 60 C104 68 110 70 112 62 C118 68 122 78 120 90 C116 102 108 106 100 106 C92 106 84 102 80 90 Z" fill={skin} />
        <path d="M86 80 L97 82 L88 86 Z M114 80 L103 82 L112 86 Z" fill="#fff8c8" stroke={INK} strokeWidth="1.2" />
        <path d="M94 98 Q100 100 106 98" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </>
    );
    case 'rock': return (
      <>
        <path d="M74 84 C70 58 86 46 100 46 C114 46 130 58 126 84 C126 100 116 112 100 114 C84 112 74 100 74 84 Z" fill={skin} {...k} />
        {[[84, 56], [100, 52], [114, 58], [80, 72], [120, 74], [86, 100], [114, 100], [100, 108]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 8} ${y} l6 -6 l9 1 l3 7 l-6 6 l-9 -1 z`} fill={dark(skin, 0.12)} stroke={INK} strokeWidth="1.3" />)}
        <path d="M82 72 L98 76 L98 70 Z M118 72 L102 76 L102 70 Z" fill={dark(skin, 0.4)} stroke={INK} strokeWidth="1.6" />
        <circle cx="92" cy="78" r="2.2" fill="#6fc6ff" stroke={INK} strokeWidth="0.8" /><circle cx="108" cy="78" r="2.2" fill="#6fc6ff" stroke={INK} strokeWidth="0.8" />
        <path d="M88 98 Q100 94 112 98" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </>
    );
    case 'robot': return (
      <>
        <path d="M78 80 C76 56 88 47 100 47 C112 47 124 56 122 80 L120 94 C118 104 110 110 100 111 C90 110 82 104 80 94 Z" fill={maskF} {...k} />
        <path d="M84 58 C92 54 108 54 116 58 M82 92 L90 90 M118 92 L110 90 M100 96 L100 106" fill="none" stroke={INK} strokeWidth="1.4" strokeOpacity="0.7" />
        <Eyes kind={L.eyes ?? 'slit'} color={L.eyeColor} />
        {f.has('gem') && <path d="M100 56 L106 62 L100 68 L94 62 Z" fill={GOLD} stroke={INK} strokeWidth="1.4" />}
        {f.has('grin') && <path d="M88 98 Q100 106 112 98 Q100 101 88 98 Z" fill={L.eyeColor ?? '#ff3b3b'} stroke={INK} strokeWidth="1.4" />}
        <path d="M110 52 C120 60 124 76 120 94 L114 102 C118 84 118 66 110 52 Z" fill="#000" opacity="0.22" />
        <path d="M86 54 Q96 49 108 51" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2.4" strokeLinecap="round" />
      </>
    );
    case 'titan': return (
      <>
        {ears}
        <path d="M76 82 C74 58 88 48 100 48 C112 48 126 58 124 82 L122 102 C118 112 110 118 100 118 C90 118 82 112 78 102 Z" fill={skin} {...k} />
        <path d="M86 104 L88 116 M94 106 L95 118 M106 106 L105 118 M114 104 L112 116" stroke={dark(skin, 0.4)} strokeWidth="2.2" strokeLinecap="round" />
        <Eyes kind="normal" y={82} />
        <path d="M84 76 L97 79 M116 76 L103 79" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M100 84 L97 94 L102 95" fill="none" stroke={INK} strokeWidth="1.4" />
        <path d="M92 102 Q100 100 108 102" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M76 74 C74 52 88 42 100 42 C112 42 126 52 124 74 L118 70 C116 58 108 52 100 52 C92 52 84 58 82 70 Z" fill={mask} {...inkLine(2.4)} />
        <path d="M112 56 C122 66 124 84 120 102 L114 110 C118 92 118 72 112 56 Z" fill="#000" opacity="0.22" />
      </>
    );
    default: return open;
  }
}

function PropBack({ prop, color, trim, build }: { prop: Prop; color: string; trim: string; build: Build }) {
  const k = inkLine(2.6);
  void trim;
  switch (prop) {
    case 'bow': return <><path d="M28 30 C6 90 6 140 30 196" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M28 30 C6 90 6 140 30 196" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" /><path d="M28 30 L30 196" stroke="#e8edf4" strokeWidth="1" /><path d="M30 112 L84 100" stroke={INK} strokeWidth="2" /><path d="M84 100 L76 96 L78 104 Z" fill={INK} /></>;
    case 'swords': return <><path d="M60 140 L146 12" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M60 140 L146 12" stroke={color} strokeWidth="4" strokeLinecap="round" /><path d="M140 140 L54 12" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M140 140 L54 12" stroke={color} strokeWidth="4" strokeLinecap="round" /><path d="M68 128 L80 136 M132 128 L120 136" stroke={INK} strokeWidth="5" strokeLinecap="round" /></>;
    case 'wings': return (
      <g {...k}>
        {[-1, 1].map((s) => <path key={s} d={`M${100 + s * 20} 130 C${100 + s * 50} 90 ${100 + s * 80} 60 ${100 + s * 104} 40 L${100 + s * 96} 70 L${100 + s * 106} 74 L${100 + s * 92} 100 L${100 + s * 100} 106 L${100 + s * 82} 128 Z`} fill={color} />)}
        {[-1, 1].map((s) => <path key={`l${s}`} d={`M${100 + s * 40} 112 L${100 + s * 90} 66 M${100 + s * 46} 122 L${100 + s * 92} 96`} fill="none" strokeWidth="1.4" />)}
      </g>
    );
    case 'insectwings': return <g opacity="0.85">{[-1, 1].map((s) => <g key={s}><ellipse cx={100 + s * 56} cy="74" rx="40" ry="18" transform={`rotate(${s * -30} ${100 + s * 56} 74)`} fill="#bfe9ff" fillOpacity="0.55" {...inkLine(1.8)} /><ellipse cx={100 + s * 50} cy="108" rx="30" ry="12" transform={`rotate(${s * 20} ${100 + s * 50} 108)`} fill="#bfe9ff" fillOpacity="0.45" {...inkLine(1.6)} /></g>)}</g>;
    case 'tentacles': return <g fill="none" strokeLinecap="round">{[[20, 40], [180, 40], [8, 120], [192, 120]].map(([x, y], i) => <g key={i}><path d={`M100 150 C${(100 + x) / 2} ${i < 2 ? 160 : 100} ${x} ${y + 40} ${x} ${y}`} stroke={INK} strokeWidth="10" /><path d={`M100 150 C${(100 + x) / 2} ${i < 2 ? 160 : 100} ${x} ${y + 40} ${x} ${y}`} stroke={color} strokeWidth="7" strokeDasharray="5 2" /><path d={`M${x - 7} ${y - 4} L${x} ${y + 6} L${x + 7} ${y - 4}`} stroke={INK} strokeWidth="3" /></g>)}</g>;
    case 'board': return <path d="M2 186 C40 150 150 120 196 128 C170 150 60 196 2 186 Z" fill={color} {...k} />;
    case 'staff': return <><path d="M156 206 L176 10" stroke={INK} strokeWidth="8" strokeLinecap="round" /><path d="M156 206 L176 10" stroke={color} strokeWidth="5" strokeLinecap="round" /><path d="M176 10 C164 14 162 30 176 34 C190 30 188 14 176 10 Z" fill={light(color, 0.3)} {...inkLine(2)} /></>;
    case 'spear': return <><path d="M168 206 L180 14" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M168 206 L180 14" stroke="#c9a86b" strokeWidth="4" strokeLinecap="round" /><path d="M180 2 L188 26 L180 32 L172 26 Z" fill={color} {...inkLine(2)} /></>;
    case 'cannon': return <><path d={`M124 ${SHOULDER_Y[build] - 6} L176 ${SHOULDER_Y[build] - 30} L184 ${SHOULDER_Y[build] - 14} L132 ${SHOULDER_Y[build] + 8} Z`} fill={color} {...k} /><circle cx="180" cy={SHOULDER_Y[build] - 22} r="6" fill={INK} /></>;
    default: return null;
  }
}

function PropFront({ prop, color, trim, suit, suit2, skin, build, uid }: { prop: Prop; color: string; trim: string; suit: string; suit2: string; skin: string; build: Build; uid: string }) {
  const k = inkLine(2.6);
  void build; void uid;
  const fist = (x: number, y: number, c: string) => <path d={`M${x - 14} ${y - 10} C${x - 14} ${y - 20} ${x + 14} ${y - 20} ${x + 14} ${y - 10} L${x + 14} ${y + 10} C${x + 14} ${y + 18} ${x - 14} ${y + 18} ${x - 14} ${y + 10} Z M${x - 14} ${y - 4} L${x + 14} ${y - 4} M${x - 5} ${y - 16} L${x - 5} ${y - 4} M${x + 4} ${y - 16} L${x + 4} ${y - 4}`} fill={c} {...inkLine(2.4)} />;
  switch (prop) {
    case 'hammer': return (
      <g transform="rotate(16 166 120)">
        <rect x="161" y="108" width="9" height="96" rx="3" fill="#8a5a2b" {...k} />
        <rect x="142" y="86" width="48" height="30" rx="4" fill={color} {...k} />
        <path d="M146 92 L186 92" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.4" />
        <rect x="142" y="102" width="48" height="14" rx="3" fill="#000" opacity="0.2" />
      </g>
    );
    case 'shield': return (
      <g>
        <circle cx="52" cy="168" r="38" fill={color} {...inkLine(3)} />
        <circle cx="52" cy="168" r="29" fill={trim} stroke={INK} strokeWidth="1.4" />
        <circle cx="52" cy="168" r="21" fill={color} stroke={INK} strokeWidth="1.4" />
        <circle cx="52" cy="168" r="14" fill={suit} stroke={INK} strokeWidth="1.4" />
        <path d={star(52, 168, 12)} fill={trim} stroke={INK} strokeWidth="1.2" />
        <path d="M24 150 A34 34 0 0 1 46 132" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
      </g>
    );
    case 'claws': return (
      <g>
        {[0, 1, 2].map((i) => <path key={i} d={`M${150 + i * 9} 172 L${158 + i * 12} ${96 + i * 4} L${162 + i * 12} ${100 + i * 4} L${158 + i * 9} 172 Z`} fill={color} {...inkLine(2)} />)}
        {fist(162, 184, trim === INK ? skin : suit2)}
      </g>
    );
    case 'sword': return <g transform="rotate(-24 164 140)"><path d="M160 60 L168 60 L170 160 L158 160 Z" fill={color} {...k} /><path d="M164 64 L164 156" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.4" /><rect x="148" y="158" width="32" height="7" rx="2" fill={GOLD} {...inkLine(2)} /><rect x="160" y="165" width="8" height="26" rx="2" fill="#3a2a22" {...inkLine(2)} /></g>;
    case 'gun': return <g transform="rotate(-14 160 170)"><path d="M126 160 L196 152 L198 170 L160 176 L156 196 L140 196 L142 178 L128 178 Z" fill={color} {...k} /><rect x="186" y="150" width="18" height="10" rx="2" fill={light(color, 0.3)} {...inkLine(2)} /><path d="M132 168 L190 162" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" /></g>;
    case 'blasters': return <><g transform="rotate(-20 168 172)"><path d="M150 166 L196 160 L196 174 L170 178 L168 194 L156 194 L158 178 L150 178 Z" fill={color} {...k} /></g><g transform="rotate(20 32 172)"><path d="M50 166 L4 160 L4 174 L30 178 L32 194 L44 194 L42 178 L50 178 Z" fill={color} {...k} /></g></>;
    case 'gauntlet': return (
      <g>
        <path d="M140 198 L144 156 C144 140 184 140 184 156 L188 198 Z" fill={color} {...k} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${146 + i * 10} 156 L${146 + i * 10} 126 C${146 + i * 10} 120 ${154 + i * 10} 120 ${154 + i * 10} 126 L${154 + i * 10} 156`} fill={color} {...inkLine(2)} />)}
        {['#ff3b3b', '#3b7bff', '#ffe23b', '#3bff7b', '#c43bff', '#ff8a1f'].map((g, i) => <circle key={g} cx={i < 4 ? 150 + i * 10 : 164} cy={i < 4 ? 132 : i === 4 ? 172 : 150} r={i === 4 ? 6 : 3.4} fill={g} stroke={INK} strokeWidth="1.2" />)}
      </g>
    );
    case 'axe': return <g transform="rotate(14 164 140)"><rect x="160" y="70" width="8" height="130" rx="3" fill="#8a5a2b" {...k} /><path d="M168 74 C192 70 196 100 184 112 C180 100 174 96 168 98 Z" fill={color} {...k} /></g>;
    case 'knives': return <>{[[148, -20], [38, 20]].map(([x, r]) => <g key={x} transform={`rotate(${r} ${x + 6} 160)`}><path d={`M${x} 120 L${x + 12} 120 L${x + 10} 166 L${x + 2} 166 Z`} fill={color} {...inkLine(2)} /><rect x={x - 2} y="166" width="16" height="22" rx="3" fill="#3a2a22" {...inkLine(2)} /></g>)}</>;
    case 'bomb': return <><circle cx="40" cy="170" r="16" fill={color} {...k} /><path d="M30 164 L36 168 L30 172 M50 164 L44 168 L50 172 M32 180 Q40 176 48 180" fill="none" stroke={INK} strokeWidth="2" /><path d="M40 154 L40 146" stroke={INK} strokeWidth="3" /></>;
    case 'club': return <g transform="rotate(-30 160 160)"><rect x="156" y="100" width="12" height="96" rx="5" fill={color} {...k} /><path d="M159 106 L159 190" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" /></g>;
    case 'fist': return fist(162, 176, skin);
    default: return null;
  }
}

function Fx({ kind, color, seed, uid, layer }: { kind: Fx; color: string; seed: number; uid: string; layer: 'back' | 'front' }): ReactNode {
  const glow = `url(#glow${uid})`;
  if (layer === 'back') {
    switch (kind) {
      case 'lightning': return <g fill="none" strokeLinecap="round" strokeLinejoin="round">{[[30, 0, 100], [170, 4, 110], [150, 10, 70]].map(([x, y, len], i) => <g key={i}><path d={bolt(x, y, len, seed >>> i)} stroke={INK} strokeWidth="6" /><path d={bolt(x, y, len, seed >>> i)} stroke={color} strokeWidth="3" /></g>)}</g>;
      case 'magic': return <g transform="translate(100 78)" opacity="0.95"><circle r="56" fill="none" stroke={color} strokeWidth="3" /><circle r="48" fill="none" stroke={color} strokeWidth="1.4" strokeDasharray="4 3" /><rect x="-34" y="-34" width="68" height="68" fill="none" stroke={color} strokeWidth="2" transform="rotate(45)" /><rect x="-34" y="-34" width="68" height="68" fill="none" stroke={color} strokeWidth="2" /><circle r="56" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.8" /></g>;
      case 'hex': return <g fill="none" stroke={color} strokeLinecap="round" opacity="0.9">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${20 + i * 44} 196 C${10 + i * 44} 150 ${50 + i * 40} 120 ${30 + i * 44} ${70 - i * 6} S ${60 + i * 30} 20 ${40 + i * 40} 4`} strokeWidth="5" />)}</g>;
      case 'cosmic': return <g>{Array.from({ length: 14 }, (_, i) => <path key={i} d={star(((seed >>> i) % 190) + 5, ((seed >>> (i + 3)) % 120) + 4, 3 + (i % 3) * 2, 0.3)} fill={i % 3 ? '#ffffff' : color} opacity="0.9" />)}<circle cx="100" cy="80" r="60" fill={glow} opacity="0.5" /></g>;
      case 'gamma': return <><circle cx="100" cy="96" r="96" fill={glow} opacity="0.7" /><g stroke={INK} strokeWidth="1.6" fill="none" opacity="0.6"><path d="M10 40 l14 10 l-6 12 l14 8 M186 30 l-12 14 l8 10 l-14 10" /></g></>;
      case 'psychic': return <g fill="none" stroke={color} opacity="0.9">{[30, 44, 58, 72].map((r, i) => <circle key={r} cx="100" cy="78" r={r} strokeWidth={3 - i * 0.5} strokeDasharray={i % 2 ? '6 4' : undefined} />)}</g>;
      case 'energy': case 'force': return <circle cx="100" cy={kind === 'force' ? 110 : 92} r={kind === 'force' ? 96 : 88} fill={glow} opacity={kind === 'force' ? 0.55 : 0.6} />;
      case 'fire': return <g>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 24 - 6} 210 C${i * 24 - 14} 170 ${i * 24 + 4} ${150 - (i % 3) * 20} ${i * 24 + 8} ${120 - (i % 4) * 16} C${i * 24 + 14} ${150 - (i % 3) * 20} ${i * 24 + 30} 170 ${i * 24 + 22} 210 Z`} fill={i % 2 ? color : '#ff5a1f'} stroke={INK} strokeWidth="1.6" opacity="0.95" />)}</g>;
      case 'ice': return <g>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${10 + i * 26} 200 L${18 + i * 26} ${120 - (i % 3) * 24} L${26 + i * 26} 200 Z`} fill="#dff6ff" stroke={INK} strokeWidth="1.4" opacity="0.85" />)}</g>;
      case 'web': return <g fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.2">{[0, 1].map((c) => <g key={c} transform={c ? 'translate(200 0) scale(-1 1)' : undefined}>{[10, 30, 50, 70].map((a) => <path key={a} d={`M0 0 L${Math.cos((a * Math.PI) / 180) * 90} ${Math.sin((a * Math.PI) / 180) * 90}`} />)}{[24, 46, 70].map((r) => <path key={r} d={`M${r} 0 Q${r * 0.8} ${r * 0.5} ${r * 0.2} ${r}`} />)}</g>)}</g>;
      case 'smoke': return <g opacity="0.85">{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={(i * 31 + (seed % 17)) % 200} cy={140 + ((seed >>> i) % 50)} r={14 + (i % 3) * 6} fill={color} stroke={INK} strokeWidth="1.4" />)}</g>;
      case 'speed': return <g stroke="#ffffff" strokeOpacity="0.75" strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i % 2 ? 0 : 140} ${16 + i * 13} l${40 + (i % 4) * 14} 0`} strokeWidth={1.2 + (i % 3)} />)}</g>;
      case 'magnet': return <g fill="none" stroke={color} strokeWidth="2.4" opacity="0.9">{[30, 50, 70].map((r) => <path key={r} d={`M${100 - r} 200 C${100 - r} ${60 - r / 2} ${100 + r} ${60 - r / 2} ${100 + r} 200`} />)}</g>;
      case 'time': return <g transform="translate(100 78)" fill="none" stroke={color}><circle r="58" strokeWidth="3" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -58 L0 -50" strokeWidth="2.4" transform={`rotate(${i * 30})`} />)}<path d="M0 0 L0 -40 M0 0 L28 10" strokeWidth="3" strokeLinecap="round" /></g>;
      case 'shadow': return <path d="M0 200 C30 140 10 80 40 30 L60 200 Z M200 200 C170 140 190 80 160 30 L140 200 Z" fill="#000" opacity="0.4" />;
      case 'sonic': return <g fill="none" stroke={color} opacity="0.85">{[20, 34, 48].map((r) => <path key={r} d={`M${100 - r * 1.6} ${78 - r} A${r * 1.8} ${r * 1.8} 0 0 1 ${100 + r * 1.6} ${78 - r}`} strokeWidth="2.4" />)}</g>;
      case 'leaves': return <g>{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={(i * 23 + (seed % 13)) % 200} cy={10 + ((seed >>> i) % 90)} rx="6" ry="3" transform={`rotate(${i * 37} ${(i * 23 + (seed % 13)) % 200} ${10 + ((seed >>> i) % 90)})`} fill={color} stroke={INK} strokeWidth="1" />)}</g>;
      case 'stretch': return <g fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round"><path d="M30 200 C10 140 60 120 20 60 C0 30 30 10 50 20" /><path d="M30 200 C10 140 60 120 20 60 C0 30 30 10 50 20" stroke={color} strokeWidth="6" /></g>;
      case 'rings': return null;
      default: return null;
    }
  }
  switch (kind) {
    case 'repulsor': return <><circle cx="168" cy="172" r="28" fill={glow} /><circle cx="168" cy="172" r="9" fill="#ffffff" stroke={INK} strokeWidth="2" /><path d="M168 172 L210 150 M168 172 L214 176" stroke={color} strokeWidth="3" opacity="0.8" /></>;
    case 'rings': return <g fill="none" strokeWidth="3.4">{[0, 1, 2].map((i) => <ellipse key={i} cx={36 + i * 4} cy={150 + i * 12} rx="22" ry="6" stroke={color} />)}{[0, 1, 2].map((i) => <ellipse key={`r${i}`} cx={164 - i * 4} cy={150 + i * 12} rx="22" ry="6" stroke={color} />)}</g>;
    case 'web': return <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round"><path d="M168 176 L200 120" /><path d="M168 176 L200 120" stroke={INK} strokeWidth="0.6" /></g>;
    case 'force': return <circle cx="100" cy="112" r="94" fill="none" stroke={color} strokeWidth="2.4" strokeDasharray="10 6" opacity="0.9" />;
    case 'energy': return <circle cx="168" cy="176" r="18" fill={glow} opacity="0.8" />;
    default: return null;
  }
}
