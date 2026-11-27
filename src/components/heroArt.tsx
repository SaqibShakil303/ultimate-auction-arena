// Hero emblems: one generic symbol per hero (a hammer, a shield, a moon…). The invented Original
// Heroes wear theirs on the chest of their illustration (see comicHeroArt.tsx). These are generic
// icons, not likenesses of any copyrighted character.

import {
  Anchor, Atom, Axe, Biohazard, Binoculars, Bird, Bomb, BookOpen, Bot, BicepsFlexed, Brain, Bug, Castle, Cat, CircleDot,
  CloudLightning, Cog, Compass, Cpu, Crosshair, Crown, Diamond, Dna, Drama, Droplet, Eye, EyeOff, Feather, Fingerprint,
  Flame, FlaskConical, Flower2, Gavel, Gem, Ghost, Glasses, Hammer, Hand, Headphones, HeartPulse, Hourglass, Infinity as InfinityIcon,
  Laugh, Leaf, Lightbulb, Magnet, Minimize2, Moon, Mountain, Music, Network, Orbit, PawPrint, Radar, Rocket, Satellite, Scale,
  Send, Shield, ShieldHalf, ShieldPlus, Skull, Snowflake, Sparkles, Sprout, Star, Sun, Sword, Swords, Target, Timer, Tornado,
  TreePine, WandSparkles, Waves, Wind, Zap, type LucideIcon,
} from 'lucide-react';
import type { HeroCard, HeroClass } from '../../shared/types';
import { hashStr } from '../../shared/util';

const CLASS_ICON: Record<HeroClass, LucideIcon> = { Tank: Shield, Damage: Zap, Mystic: Sparkles, Tech: Cpu, Controller: Orbit, Support: HeartPulse };
/** Base hue per class; each hero shifts a little so no two emblems look identical. */
const CLASS_HUE: Record<HeroClass, number> = { Tank: 214, Damage: 8, Mystic: 284, Tech: 190, Controller: 250, Support: 146 };

const ICONS: Record<string, LucideIcon> = {
  // Marvel-inspired core roster — generic symbols only
  'Iron Man': Atom, Thor: Hammer, Hulk: BicepsFlexed, 'Captain America': Shield, 'Black Widow': Crosshair, Hawkeye: Target,
  'Doctor Strange': Eye, 'Scarlet Witch': Sparkles, 'Spider-Man': Bug, 'Black Panther': Cat, 'Ant-Man': Minimize2, Wasp: Feather,
  Vision: Gem, 'Captain Marvel': Star, Loki: Drama, 'Winter Soldier': Snowflake, Falcon: Bird, 'War Machine': Rocket,
  'Star-Lord': Headphones, Gamora: Sword, Groot: TreePine, 'Rocket Raccoon': Bomb, Drax: Swords, Nebula: Orbit, Mantis: Leaf,
  Shuri: FlaskConical, Okoye: ShieldHalf, Valkyrie: Axe, Wong: BookOpen, 'Nick Fury': Binoculars, Daredevil: Scale,
  Wolverine: PawPrint, Deadpool: Laugh, Storm: CloudLightning, 'Professor X': Brain, 'Jean Grey': Flame, Cyclops: Glasses,
  'Shang-Chi': CircleDot, 'Moon Knight': Moon, 'She-Hulk': Gavel, 'Ms. Marvel': Hand, 'Silver Surfer': Waves, Quicksilver: Wind,
  Nightcrawler: Ghost, 'Mister Fantastic': InfinityIcon, 'Invisible Woman': EyeOff, 'Human Torch': Sun, 'The Thing': Mountain,
  // villains expansion
  Thanos: Diamond, Ultron: Bot, Hela: Crown, Killmonger: Cat, 'Green Goblin': Bomb, 'Doctor Octopus': Network, Venom: Droplet,
  Magneto: Magnet, 'Doctor Doom': Castle, Kang: Hourglass, 'Red Skull': Skull, Mysterio: Glasses, Dormammu: Flame,
  Juggernaut: Mountain, Mystique: Drama, Abomination: Biohazard,
  // original heroes
  'Aegis Prime': ShieldPlus, 'Bastion Rook': Castle, Ironroot: Sprout, Magnaforge: Flame, Tidewall: Waves, 'Granite Vow': Mountain,
  Colossa: BicepsFlexed, Voltara: Zap, 'Ember Lynx': Cat, Riftblade: Sword, 'Sable Comet': Send, 'Kestrel Nine': Crosshair,
  Thornstrike: Flower2, 'Nova Jackal': Sun, 'Crimson Tempo': Music, 'Nyx Oracle': Eye, Starweaver: Star, 'Hollow Saint': Ghost,
  Runebinder: BookOpen, 'Astral Monk': WandSparkles, 'Lady Eclipse': Moon, Cipher: Fingerprint, Gearhawk: Cog, 'Photon Jack': Lightbulb,
  'Nanite Queen': Dna, 'Circuit Sage': Cpu, 'Drone Marshal': Satellite, 'Quantum Fox': Atom, Mindloom: Brain, Gravitas: Anchor,
  Frostline: Snowflake, 'Echo Maze': Radar, 'Tempest Warden': Tornado, 'Chrono Wren': Timer, Halcyon: Bird, Beacon: Lightbulb,
  Lifebloom: Leaf, 'Rally Kite': Wind, 'Mender Vale': HeartPulse, 'Captain Meridian': Compass,
};

export function heroIcon(card: HeroCard): LucideIcon {
  return ICONS[card.name] ?? CLASS_ICON[card.cls];
}
export function heroHues(card: HeroCard): [number, number] {
  const h = (CLASS_HUE[card.cls] + (hashStr(card.name) % 44) - 22 + 360) % 360;
  return [h, (h + 38 + (hashStr(card.id) % 30)) % 360];
}
