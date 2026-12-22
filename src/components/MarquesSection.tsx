import {ArrowUpRight} from 'lucide-react';
import {BRAND_COUNTS, BrandName, MARQUE_PROFILES} from '../data/cars';
import {VehicleImage} from './VehicleImage';

interface MarquesSectionProps {
  onFilterByBrand: (brand: BrandName) => void;
}

export function MarquesSection({onFilterByBrand}: MarquesSectionProps) {
  return (
    <section
      id="marques"
      className="border-t border-[#1c212c] bg-[#0c0f15] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4 border-b border-[#1e2430] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#d5a84f] uppercase">
              Partner Houses
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Marques &amp; Engineering Provenance
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#a5aab5]">
            Select any manufacturer below to explore all 100 dedicated models in
            the AUTOVERSE catalog.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {MARQUE_PROFILES.map((marque) => (
            <button
              key={marque.brand}
              type="button"
              onClick={() => onFilterByBrand(marque.brand)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#222834] bg-[#11151d] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d5a84f]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#090b10]">
                <VehicleImage
                  src={marque.image}
                  alt={`${marque.brand} flagship studio showcase`}
                  brand={marque.brand}
                  model={marque.flagshipModel}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#a5aab5]">
                    <span className="truncate">{marque.origin}</span>
                    <span className="font-mono tabular-nums shrink-0">
                      Est. {marque.founded}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#f4f3ef] transition-colors duration-150 group-hover:text-[#d5a84f]">
                    {marque.brand}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#a5aab5]">
                    {marque.ethos}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#1e2430] pt-3 text-xs font-medium text-[#d5a84f]">
                  <span className="font-mono tabular-nums">
                    {BRAND_COUNTS[marque.brand]} Models
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
