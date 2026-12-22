import {ColorFamily} from './types';

export interface PaintFinish {
  paintName: string;
  paintHex: string;
  colorFamily: ColorFamily;
}

export const COLOR_FAMILIES: ColorFamily[] = [
  'Red',
  'Blue',
  'Green',
  'Gold & Yellow',
  'Orange & Copper',
  'Purple & Plum',
  'Teal & Cyan',
  'Silver & Grey',
  'Black & Obsidian',
  'White & Pearl',
];

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const light = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) {
    r = c;
    g = x;
  } else if (hue < 120) {
    r = x;
    g = c;
  } else if (hue < 180) {
    g = c;
    b = x;
  } else if (hue < 240) {
    g = x;
    b = c;
  } else if (hue < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  const toHex = (val: number) =>
    Math.round((val + m) * 255)
      .toString(16)
      .padStart(2, '0');

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

interface ColorBand {
  family: ColorFamily;
  hueStart: number;
  hueEnd: number;
  satRange: [number, number];
  lightRange: [number, number];
  baseNames: string[];
  finishes: string[];
}

const COLOR_BANDS: ColorBand[] = [
  {
    family: 'Red',
    hueStart: 345,
    hueEnd: 368,
    satRange: [64, 88],
    lightRange: [36, 54],
    baseNames: [
      'Crimson',
      'Carmine',
      'Rosso Corsa',
      'Aventurin Red',
      'Toronto Red',
      'Guards Red',
      'Patagonia Red',
      'Ruby Star',
      'Rosso Dubarry',
      'Bordeaux',
      'Scarlet',
      'Garnet',
    ],
    finishes: ['Metallic', 'Satin', 'Pearl', 'Gloss', 'Tinted Clear'],
  },
  {
    family: 'Blue',
    hueStart: 205,
    hueEnd: 242,
    satRange: [62, 90],
    lightRange: [38, 58],
    baseNames: [
      'Portimao Blue',
      'Tanzanite Blue',
      'San Marino Blue',
      'Gentian Blue',
      'Blu Francia',
      'Sapphire Blue',
      'Estoril Blue',
      'Laguna Seca',
      'Cobalt',
      'Azzurro',
      'Marina Bay',
      'Tasman Blue',
    ],
    finishes: ['Metallic', 'Frozen Matte', 'Pearl', 'Gloss', 'Deep Clear'],
  },
  {
    family: 'Green',
    hueStart: 120,
    hueEnd: 162,
    satRange: [48, 80],
    lightRange: [34, 52],
    baseNames: [
      'Isle of Man Green',
      'British Racing Green',
      'Verde Smeraldo',
      'Oak Green',
      'Emerald',
      'Signal Green',
      'Malachite',
      'Pangea Green',
      'Python Green',
      'Oxford Green',
      'Aurum Moss',
      'Forest',
    ],
    finishes: ['Metallic', 'Satin', 'Heritage Gloss', 'Pearl', 'Matte'],
  },
  {
    family: 'Gold & Yellow',
    hueStart: 40,
    hueEnd: 56,
    satRange: [72, 92],
    lightRange: [48, 64],
    baseNames: [
      'Giallo Modena',
      'Austin Yellow',
      'Racing Yellow',
      'Solarbeam',
      'Champagne Gold',
      'Oro Chiaro',
      'Dakar Yellow',
      'Sunburst',
      'Speed Yellow',
      'Satin Aurelia',
      'Amber Gold',
      'Honey Brass',
    ],
    finishes: ['Metallic', 'Liquid Gloss', 'Satin', 'Pearl', 'Chroma'],
  },
  {
    family: 'Orange & Copper',
    hueStart: 16,
    hueEnd: 34,
    satRange: [72, 92],
    lightRange: [44, 58],
    baseNames: [
      'Sakhir Orange',
      'Papaya Spark',
      'Lava Orange',
      'Fire Orange',
      'Sedona Terracotta',
      'Valencia Orange',
      'Copper Bronze',
      'Rame Opaco',
      'Tangerine',
      'Sunset',
      'Canyon Copper',
      'Bahama Amber',
    ],
    finishes: ['Metallic', 'Satin', 'Pearl', 'Magno Matte', 'Gloss'],
  },
  {
    family: 'Purple & Plum',
    hueStart: 266,
    hueEnd: 308,
    satRange: [52, 82],
    lightRange: [38, 56],
    baseNames: [
      'Twilight Purple',
      'Viola Parsifae',
      'Techno Violet',
      'Amethyst',
      'Daytona Violet',
      'Thundernight',
      'Velvet Orchid',
      'Imperial Plum',
      'Ultraviolet',
      'Aubergine',
      'Royal Iris',
      'Venetian Violet',
    ],
    finishes: ['Metallic', 'Pearl', 'Satin', 'Deep Gloss', 'Iridescent'],
  },
  {
    family: 'Teal & Cyan',
    hueStart: 174,
    hueEnd: 198,
    satRange: [60, 86],
    lightRange: [40, 56],
    baseNames: [
      'Miami Blue',
      'Atlantis Teal',
      'Snapper Rocks',
      'Petronas Cyan',
      'Riviera Teal',
      'Aegean Turquoise',
      'Glacier Cyan',
      'Long Beach Teal',
      'Bahrain Mint',
      'Iceberg Aqua',
      'Lagoon',
      'Pacific',
    ],
    finishes: ['Metallic', 'Gloss', 'Satin', 'Pearl', 'Tri-Coat'],
  },
  {
    family: 'Silver & Grey',
    hueStart: 205,
    hueEnd: 225,
    satRange: [8, 18],
    lightRange: [44, 72],
    baseNames: [
      'Grigio Rinascimento',
      'Selenite Grey',
      'Donington Grey',
      'Chalk',
      'Agate Grey',
      'Eiger Silver',
      'Carpathian Grey',
      'Nardo Grey',
      'GT Silver',
      'Dolomite Silver',
      'Graphite',
      'Titanium',
    ],
    finishes: ['Metallic', 'Magno Matte', 'Satin', 'Liquid', 'Solid Gloss'],
  },
  {
    family: 'Black & Obsidian',
    hueStart: 215,
    hueEnd: 235,
    satRange: [10, 22],
    lightRange: [14, 26],
    baseNames: [
      'Obsidian Black',
      'Sapphire Black',
      'Nero Mamba',
      'Jet Black',
      'Santorini Black',
      'Basalt Black',
      'Onyx',
      'Carbon Shadow',
      'Midnight Graphite',
      'Nocturne',
      'Volcano Black',
      'Stealth Noir',
    ],
    finishes: ['Metallic', 'Frozen Matte', 'Exposed Carbon', 'Gloss', 'Satin'],
  },
  {
    family: 'White & Pearl',
    hueStart: 35,
    hueEnd: 55,
    satRange: [12, 26],
    lightRange: [80, 92],
    baseNames: [
      'Bianco Benny',
      'Carrera White',
      'Mineral White',
      'Polar White',
      'Fuji White',
      'Alabaster',
      'Ice Pearl',
      'Cashmere Ivory',
      'Moonstone',
      'Glacier White',
      'Porcelain',
      'Alpine Silk',
    ],
    finishes: ['Pearl', 'Metallic', 'Satin', 'Tri-Coat', 'Matte'],
  },
];

// Build 500 unique paint finishes (50 per color family)
function generateUniquePaints(): PaintFinish[] {
  const paints: PaintFinish[] = [];
  const usedHex = new Set<string>();
  const usedNames = new Set<string>();

  for (let i = 0; i < 50; i++) {
    for (let b = 0; b < COLOR_BANDS.length; b++) {
      const band = COLOR_BANDS[b];
      const baseName = band.baseNames[i % band.baseNames.length];
      const finish = band.finishes[Math.floor(i / band.baseNames.length) % band.finishes.length];
      const variantCode = Math.floor(i / (band.baseNames.length * band.finishes.length));
      const suffix = variantCode > 0 ? ` Edition ${variantCode + 1}` : '';

      let paintName = `${baseName} ${finish}${suffix}`;
      let nameGuard = 2;
      while (usedNames.has(paintName)) {
        paintName = `${baseName} ${finish} No. ${nameGuard}`;
        nameGuard++;
      }
      usedNames.add(paintName);

      const t = i / 49;
      const hue = band.hueStart + (band.hueEnd - band.hueStart) * t;
      const sat =
        band.satRange[0] +
        ((i * 7) % 11) / 10 * (band.satRange[1] - band.satRange[0]);
      const light =
        band.lightRange[0] +
        ((i * 3) % 9) / 8 * (band.lightRange[1] - band.lightRange[0]);

      let paintHex = hslToHex(hue, sat, light);
      let adjust = 0;
      while (usedHex.has(paintHex)) {
        adjust++;
        paintHex = hslToHex(hue + adjust * 1.3, sat, light + (adjust % 3));
      }
      usedHex.add(paintHex);

      paints.push({
        paintName,
        paintHex,
        colorFamily: band.family,
      });
    }
  }

  return paints;
}

export const UNIQUE_PAINTS: PaintFinish[] = generateUniquePaints();
