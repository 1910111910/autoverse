import {BMW_CARS} from './brands/bmw';
import {LAND_ROVER_CARS} from './brands/landRover';
import {MERCEDES_CARS} from './brands/mercedes';
import {PAGANI_CARS} from './brands/pagani';
import {PORSCHE_CARS} from './brands/porsche';
import {COLOR_FAMILIES} from './paints';
import {
  BodyStyle,
  BrandName,
  CarModel,
  ColorFamily,
  IMAGES,
  MarqueProfile,
} from './types';

export type {BodyStyle, BrandName, CarModel, ColorFamily, MarqueProfile};
export {COLOR_FAMILIES};

export const HERO_IMAGE = IMAGES.HERO;

export const BRANDS: BrandName[] = [
  'BMW',
  'Mercedes-Benz',
  'Land Rover',
  'Porsche',
  'Pagani',
];

export const MARQUE_PROFILES: MarqueProfile[] = [
  {
    brand: 'BMW',
    origin: 'Munich, Germany',
    founded: '1916',
    ethos:
      'Precision driver dynamics paired with executive refinement across M performance and flagship sedans.',
    flagshipModel: 'M5 & 7 Series',
    image: IMAGES.BMW_M5,
  },
  {
    brand: 'Mercedes-Benz',
    origin: 'Stuttgart, Germany',
    founded: '1926',
    ethos:
      'Benchmark cabin serenity, sculptural elegance, and hand-built Affalterbach performance engineering.',
    flagshipModel: 'S-Class & AMG GT',
    image: IMAGES.MERCEDES_S_CLASS,
  },
  {
    brand: 'Land Rover',
    origin: 'Solihull, United Kingdom',
    founded: '1948',
    ethos:
      'Architectural British composure capable of crossing continents with effortless all-terrain poise.',
    flagshipModel: 'Range Rover',
    image: IMAGES.LR_RANGE_ROVER,
  },
  {
    brand: 'Porsche',
    origin: 'Zuffenhausen, Germany',
    founded: '1931',
    ethos:
      'Motorsport-derived chassis purity spanning the rear-engine 911 icon to 800-volt electric grand tourers.',
    flagshipModel: '911 & Taycan',
    image: IMAGES.PORSCHE_911,
  },
  {
    brand: 'Pagani',
    origin: 'San Cesario sul Panaro, Italy',
    founded: '1992',
    ethos:
      'Bespoke Italian horology on wheels, uniting carbo-titanium monocoques with twin-turbo V12 artistry.',
    flagshipModel: 'Utopia & Huayra',
    image: IMAGES.PAGANI_UTOPIA,
  },
];

const CORE_COUNT = {
  bmw: 5,
  mercedes: 5,
  landRover: 4,
  porsche: 4,
  pagani: 2,
};

export const CARS: CarModel[] = [
  ...BMW_CARS.slice(0, CORE_COUNT.bmw),
  ...MERCEDES_CARS.slice(0, CORE_COUNT.mercedes),
  ...LAND_ROVER_CARS.slice(0, CORE_COUNT.landRover),
  ...PORSCHE_CARS.slice(0, CORE_COUNT.porsche),
  ...PAGANI_CARS.slice(0, CORE_COUNT.pagani),
  ...BMW_CARS.slice(CORE_COUNT.bmw),
  ...MERCEDES_CARS.slice(CORE_COUNT.mercedes),
  ...LAND_ROVER_CARS.slice(CORE_COUNT.landRover),
  ...PORSCHE_CARS.slice(CORE_COUNT.porsche),
  ...PAGANI_CARS.slice(CORE_COUNT.pagani),
];

export const BRAND_COUNTS: Record<BrandName, number> = {
  BMW: BMW_CARS.length,
  'Mercedes-Benz': MERCEDES_CARS.length,
  'Land Rover': LAND_ROVER_CARS.length,
  Porsche: PORSCHE_CARS.length,
  Pagani: PAGANI_CARS.length,
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
