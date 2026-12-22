import {ArrowDownRight} from 'lucide-react';
import {HERO_IMAGE} from '../data/cars';
import {VehicleImage} from './VehicleImage';

interface HeroProps {
  onExploreCatalog: () => void;
  onViewAllCars: () => void;
}

export function Hero({onExploreCatalog, onViewAllCars}: HeroProps) {
  return (
    <section className="relative border-b border-[#1c212c] bg-[#090b10]">
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-12 lg:px-10 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between py-2 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#d5a84f] uppercase">
                The World of Automotive Excellence
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1.06] font-semibold tracking-tight text-[#f4f3ef] text-balance sm:text-5xl lg:text-[3.5rem]">
                Welcome to{' '}
                <span className="font-medium italic text-[#d5a84f]">
                  AUTOVERSE
                </span>
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#a5aab5]">
                Discover luxury, power, innovation, and automotive excellence
                across five hundred curated models spanning BMW, Mercedes-Benz,
                Land Rover, Porsche, and Pagani.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#d5a84f] px-6 py-3 text-sm font-semibold text-[#090b10] transition-colors duration-150 hover:bg-[#e1ba68] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={onViewAllCars}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#2b3240] bg-transparent px-5 py-3 text-sm font-medium text-[#f4f3ef] transition-colors duration-150 hover:border-[#d5a84f]/70 hover:text-[#d5a84f] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
              >
                <span>View All Cars</span>
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[#222834] bg-[#11151d] lg:col-span-7">
            <div className="relative aspect-[16/9] w-full lg:h-full">
              <VehicleImage
                src={HERO_IMAGE}
                alt="AUTOVERSE dark architectural showroom featuring a carbon-fiber hypercar under champagne linear lighting"
                brand="AUTOVERSE"
                model="Showroom Archive"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090b10]/85 via-[#090b10]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xs font-medium text-[#d5a84f]">
                    Complete Archive
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[#f4f3ef]">
                    Five Iconic Marques · 100 Models Per Company
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#d0d4dc]">
                  500 VEHICLES
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#1e2430] pt-8 sm:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-medium tabular-nums text-[#f4f3ef]">
              500
            </p>
            <p className="mt-1 text-xs text-[#a5aab5]">
              Curated Production &amp; Coachbuilt Models
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tabular-nums text-[#f4f3ef]">
              100
            </p>
            <p className="mt-1 text-xs text-[#a5aab5]">
              Dedicated Vehicles Per Marque
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tabular-nums text-[#f4f3ef]">
              2.1 s
            </p>
            <p className="mt-1 text-xs text-[#a5aab5]">
              Fastest 0–60 mph Acceleration
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tabular-nums text-[#f4f3ef]">
              238 mph
            </p>
            <p className="mt-1 text-xs text-[#a5aab5]">
              Peak Hypercar Terminal Velocity
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
