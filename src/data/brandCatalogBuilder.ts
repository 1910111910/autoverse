import {UNIQUE_PAINTS} from './paints';
import {BodyStyle, BrandName, CarModel} from './types';

export interface ModelSeed {
  model: string;
  year?: number;
  bodyStyle: BodyStyle;
  specs: string;
  description?: string;
  details?: string;
  image: string;
  powertrain: string;
  horsepower: number;
  zeroToSixty: string;
  topSpeed: string;
  drivetrain: string;
  priceUsd: number;
  origin: string;
  featured?: boolean;
}

const BRAND_OFFSET: Record<BrandName, number> = {
  BMW: 0,
  'Mercedes-Benz': 100,
  'Land Rover': 200,
  Porsche: 300,
  Pagani: 400,
};

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function buildBrandCatalog(
  brand: BrandName,
  seeds: ModelSeed[],
): CarModel[] {
  const seenIds = new Set<string>();
  const offset = BRAND_OFFSET[brand];

  return seeds.slice(0, 100).map((seed, index) => {
    const baseSlug = slugify(`${brand}-${seed.model}`);
    let id = baseSlug;
    if (seenIds.has(id)) {
      id = `${baseSlug}-${index + 1}`;
    }
    seenIds.add(id);

    // Stride through the 100-paint slice for this brand so adjacent cars vary in hue
    const paintSlot = offset + ((index * 17) % 100);
    const paint = UNIQUE_PAINTS[paintSlot];

    const year = seed.year ?? 2026;
    const description =
      seed.description ??
      `${year} ${brand} ${seed.model} in ${paint.paintName} — ${seed.specs.toLowerCase()} powered by a ${seed.powertrain} producing ${seed.horsepower} hp.`;
    const details =
      seed.details ??
      `Finished in ${paint.paintName} and built in ${seed.origin}, the ${year} ${brand} ${seed.model} pairs its ${seed.powertrain} (${seed.horsepower} hp) with ${seed.drivetrain}, reaching 60 mph in ${seed.zeroToSixty} and a top velocity of ${seed.topSpeed}.`;

    return {
      id,
      brand,
      model: seed.model,
      year,
      bodyStyle: seed.bodyStyle,
      specs: seed.specs,
      description,
      details,
      image: seed.image,
      paintName: paint.paintName,
      paintHex: paint.paintHex,
      colorFamily: paint.colorFamily,
      powertrain: seed.powertrain,
      horsepower: seed.horsepower,
      zeroToSixty: seed.zeroToSixty,
      topSpeed: seed.topSpeed,
      drivetrain: seed.drivetrain,
      priceUsd: seed.priceUsd,
      origin: seed.origin,
      featured: seed.featured,
    };
  });
}
