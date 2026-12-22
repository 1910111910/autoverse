export type BrandName =
  | 'BMW'
  | 'Mercedes-Benz'
  | 'Land Rover'
  | 'Porsche'
  | 'Pagani';

export type BodyStyle = 'Sedan' | 'Coupe' | 'SUV' | 'Hypercar' | 'Roadster';

export type ColorFamily =
  | 'Red'
  | 'Blue'
  | 'Green'
  | 'Gold & Yellow'
  | 'Orange & Copper'
  | 'Purple & Plum'
  | 'Teal & Cyan'
  | 'Silver & Grey'
  | 'Black & Obsidian'
  | 'White & Pearl';

export interface CarModel {
  id: string;
  brand: BrandName;
  model: string;
  year: number;
  bodyStyle: BodyStyle;
  specs: string;
  description: string;
  details: string;
  image: string;
  paintName: string;
  paintHex: string;
  colorFamily: ColorFamily;
  powertrain: string;
  horsepower: number;
  zeroToSixty: string;
  topSpeed: string;
  drivetrain: string;
  priceUsd: number;
  origin: string;
  featured?: boolean;
}

export interface MarqueProfile {
  brand: BrandName;
  origin: string;
  founded: string;
  ethos: string;
  flagshipModel: string;
  image: string;
}

export const IMAGES = {
  HERO: '/src/assets/images/hero_autoverse_showroom_1795507552380.jpg',
  BMW_M3: '/src/assets/images/bmw_m3_competition_1795507902993.jpg',
  BMW_M4: '/src/assets/images/bmw_m4_competition_1795507903734.jpg',
  BMW_M5: '/src/assets/images/bmw_m5_sedan_1795508001682.jpg',
  BMW_7_SERIES: '/src/assets/images/bmw_7_series_1795507903763.jpg',
  BMW_X5: '/src/assets/images/bmw_x5_1795507903981.jpg',
  BMW_ROADSTER: '/src/assets/images/bmw_roadster_1795508371990.jpg',

  MERCEDES_C_CLASS: '/src/assets/images/mercedes_c_class_1795507904291.jpg',
  MERCEDES_E_CLASS: '/src/assets/images/mercedes_e_class_1795507906131.jpg',
  MERCEDES_S_CLASS: '/src/assets/images/mercedes_s_class_1795507905358.jpg',
  MERCEDES_G_CLASS: '/src/assets/images/car_rugged_offroad_suv_1795507554449.jpg',
  MERCEDES_AMG_GT: '/src/assets/images/mercedes_amg_gt_1795507906124.jpg',
  MERCEDES_SUV: '/src/assets/images/mercedes_luxury_suv_1795508371866.jpg',

  LR_DEFENDER: '/src/assets/images/land_rover_defender_1795507906649.jpg',
  LR_DISCOVERY: '/src/assets/images/land_rover_discovery_1795507908352.jpg',
  LR_RANGE_ROVER: '/src/assets/images/car_luxury_suv_1795507553909.jpg',
  LR_RANGE_ROVER_SPORT:
    '/src/assets/images/land_rover_range_rover_sport_1795507908639.jpg',

  PORSCHE_911: '/src/assets/images/car_porsche_coupe_1795507554852.jpg',
  PORSCHE_TAYCAN: '/src/assets/images/porsche_taycan_1795507909198.jpg',
  PORSCHE_CAYENNE: '/src/assets/images/porsche_cayenne_1795508002471.jpg',
  PORSCHE_PANAMERA: '/src/assets/images/porsche_panamera_1795507911408.jpg',

  PAGANI_ZONDA: '/src/assets/images/pagani_zonda_1795508373287.jpg',
  PAGANI_HUAYRA: '/src/assets/images/car_pagani_hypercar_1795507556111.jpg',
  PAGANI_UTOPIA: '/src/assets/images/pagani_utopia_1795508003183.jpg',
} as const;

export const IMAGE_MASKS: Record<string, string> = {
  [IMAGES.BMW_M3]: '/src/assets/masks/bmw_m3_mask.png',
  [IMAGES.BMW_M4]: '/src/assets/masks/bmw_m4_mask.png',
  [IMAGES.BMW_M5]: '/src/assets/masks/bmw_m5_mask.png',
  [IMAGES.BMW_7_SERIES]: '/src/assets/masks/bmw_7series_mask.png',
  [IMAGES.BMW_X5]: '/src/assets/masks/bmw_x5_mask.png',
  [IMAGES.BMW_ROADSTER]: '/src/assets/masks/bmw_roadster_mask.png',

  [IMAGES.MERCEDES_C_CLASS]: '/src/assets/masks/merc_cclass_mask.png',
  [IMAGES.MERCEDES_E_CLASS]: '/src/assets/masks/merc_eclass_mask.png',
  [IMAGES.MERCEDES_S_CLASS]: '/src/assets/masks/merc_sclass_mask.png',
  [IMAGES.MERCEDES_G_CLASS]: '/src/assets/masks/merc_gclass_mask.png',
  [IMAGES.MERCEDES_AMG_GT]: '/src/assets/masks/merc_amggt_mask.png',
  [IMAGES.MERCEDES_SUV]: '/src/assets/masks/merc_suv_mask.png',

  [IMAGES.LR_DEFENDER]: '/src/assets/masks/lr_defender_mask.png',
  [IMAGES.LR_DISCOVERY]: '/src/assets/masks/lr_discovery_mask.png',
  [IMAGES.LR_RANGE_ROVER]: '/src/assets/masks/lr_rangerover_mask.png',
  [IMAGES.LR_RANGE_ROVER_SPORT]: '/src/assets/masks/lr_rrsport_mask.png',

  [IMAGES.PORSCHE_911]: '/src/assets/masks/porsche_911_mask.png',
  [IMAGES.PORSCHE_TAYCAN]: '/src/assets/masks/porsche_taycan_mask.png',
  [IMAGES.PORSCHE_CAYENNE]: '/src/assets/masks/porsche_cayenne_mask.png',
  [IMAGES.PORSCHE_PANAMERA]: '/src/assets/masks/porsche_panamera_mask.png',

  [IMAGES.PAGANI_ZONDA]: '/src/assets/masks/pagani_zonda_mask.png',
  [IMAGES.PAGANI_HUAYRA]: '/src/assets/masks/pagani_huayra_mask.png',
  [IMAGES.PAGANI_UTOPIA]: '/src/assets/masks/pagani_utopia_mask.png',
};

export type BasePaintTone = 'dark' | 'medium' | 'light';

export const IMAGE_BASE_TONES: Record<string, BasePaintTone> = {
  [IMAGES.BMW_7_SERIES]: 'dark',
  [IMAGES.MERCEDES_S_CLASS]: 'dark',
  [IMAGES.MERCEDES_SUV]: 'dark',
  [IMAGES.PAGANI_HUAYRA]: 'dark',
  [IMAGES.PORSCHE_PANAMERA]: 'dark',

  [IMAGES.LR_RANGE_ROVER_SPORT]: 'light',
  [IMAGES.PORSCHE_TAYCAN]: 'light',
  [IMAGES.PAGANI_ZONDA]: 'light',
  [IMAGES.PAGANI_UTOPIA]: 'light',
};

