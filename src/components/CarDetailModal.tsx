import {useEffect} from 'react';
import {Bookmark, X} from 'lucide-react';
import {CarModel, formatCurrency} from '../data/cars';
import {VehicleImage} from './VehicleImage';

interface CarDetailModalProps {
  car: CarModel | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleShortlist: (carId: string) => void;
  onInquireAboutCar: (car: CarModel) => void;
}

export function CarDetailModal({
  car,
  isSaved,
  onClose,
  onToggleShortlist,
  onInquireAboutCar,
}: CarDetailModalProps) {
  useEffect(() => {
    if (!car) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [car, onClose]);

  if (!car) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070b]/85 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-car-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#d5a84f]/50 bg-[#12161f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#2a3140] bg-[#0e1219]/90 text-[#d0d4dc] transition-colors duration-150 hover:border-[#d5a84f] hover:text-[#f4f3ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between bg-[#0c0f15] lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <VehicleImage
                src={car.image}
                alt={`${car.year} ${car.brand} ${car.model} in ${car.paintName}`}
                brand={car.brand}
                model={car.model}
                paintHex={car.paintHex}
                colorFamily={car.colorFamily}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-3 border-t border-[#1e2430] p-6">
              <div className="flex items-center justify-between text-xs text-[#a5aab5]">
                <span>Exterior Finish</span>
                <span className="inline-flex items-center gap-2 font-medium text-[#f4f3ef]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 14 14"
                    className="h-3.5 w-3.5 shrink-0 rounded-[3px] ring-1 ring-white/25"
                  >
                    <rect width="14" height="14" rx="3" fill={car.paintHex} />
                  </svg>
                  <span>{car.paintName}</span>
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#a5aab5]">
                <span>Assembly Provenance</span>
                <span className="font-medium text-[#f4f3ef]">{car.origin}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#a5aab5]">
                <span>Classification</span>
                <span className="font-medium text-[#f4f3ef]">{car.specs}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#a5aab5]">
                <span className="font-semibold tracking-wider text-[#d5a84f] uppercase">
                  {car.brand}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{car.year}</span>
                <span aria-hidden="true">·</span>
                <span>{car.bodyStyle}</span>
              </div>

              <h2
                id="modal-car-title"
                className="mt-2 font-display text-3xl font-semibold text-[#f4f3ef] sm:text-4xl"
              >
                {car.brand} {car.model}
              </h2>

              <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#d5a84f]">
                Starting at {formatCurrency(car.priceUsd)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#c2c6cf]">
                {car.details}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#1e2430] py-5">
                <div>
                  <p className="text-[11px] tracking-wide text-[#8c92a0] uppercase">
                    Powertrain
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#f4f3ef]">
                    {car.powertrain}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-wide text-[#8c92a0] uppercase">
                    Peak Output
                  </p>
                  <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#f4f3ef]">
                    {car.horsepower} hp
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-wide text-[#8c92a0] uppercase">
                    0–60 mph
                  </p>
                  <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#f4f3ef]">
                    {car.zeroToSixty}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-wide text-[#8c92a0] uppercase">
                    Top Speed
                  </p>
                  <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#f4f3ef]">
                    {car.topSpeed}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-[11px] tracking-wide text-[#8c92a0] uppercase">
                    Drivetrain Architecture
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#f4f3ef]">
                    {car.drivetrain}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onInquireAboutCar(car)}
                className="flex-1 cursor-pointer rounded-md bg-[#d5a84f] px-5 py-3 text-xs font-semibold tracking-wide text-[#090b10] transition-colors duration-150 hover:bg-[#e1ba68] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
              >
                Send Feedback
              </button>
              <button
                type="button"
                onClick={() => onToggleShortlist(car.id)}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-3 text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f] ${
                  isSaved
                    ? 'border-[#d5a84f] bg-[#d5a84f]/15 text-[#d5a84f]'
                    : 'border-[#2b3240] bg-transparent text-[#f4f3ef] hover:border-[#d5a84f]/70'
                }`}
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={isSaved ? 'currentColor' : 'none'}
                  strokeWidth={1.75}
                />
                <span>{isSaved ? 'Saved' : 'Save to Shortlist'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
