import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import {
  BRANDS,
  BRAND_COUNTS,
  BodyStyle,
  BrandName,
  COLOR_FAMILIES,
  CarModel,
  ColorFamily,
  formatCurrency,
} from '../data/cars';
import {VehicleImage} from './VehicleImage';

export type BrandFilter = 'All' | BrandName;
export type BodyStyleFilter = 'All' | BodyStyle;
export type ColorFilter = 'All' | ColorFamily;
export type SortOption =
  | 'featured'
  | 'power-desc'
  | 'price-desc'
  | 'price-asc'
  | 'alpha';

interface CatalogSectionProps {
  cars: CarModel[];
  totalCount: number;
  selectedBrand: BrandFilter;
  onSelectBrand: (brand: BrandFilter) => void;
  selectedStyle: BodyStyleFilter;
  onSelectStyle: (style: BodyStyleFilter) => void;
  selectedColor: ColorFilter;
  onSelectColor: (color: ColorFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  currentPage: number;
  pageSize: number;
  showAllMode: boolean;
  onPageChange: (page: number) => void;
  onRequestViewAllCars: () => void;
  onTogglePaginatedMode: () => void;
  shortlistIds: string[];
  onToggleShortlist: (carId: string) => void;
  onSelectCar: (car: CarModel) => void;
  onResetFilters: () => void;
}

const BODY_STYLES: BodyStyleFilter[] = [
  'All',
  'Sedan',
  'Coupe',
  'SUV',
  'Roadster',
  'Hypercar',
];

export function CatalogSection({
  cars,
  totalCount,
  selectedBrand,
  onSelectBrand,
  selectedStyle,
  onSelectStyle,
  selectedColor,
  onSelectColor,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  currentPage,
  pageSize,
  showAllMode,
  onPageChange,
  onRequestViewAllCars,
  onTogglePaginatedMode,
  shortlistIds,
  onToggleShortlist,
  onSelectCar,
  onResetFilters,
}: CatalogSectionProps) {
  const brandOptions: BrandFilter[] = ['All', ...BRANDS];

  const totalPages = Math.max(1, Math.ceil(cars.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = showAllMode ? 0 : (safePage - 1) * pageSize;
  const visibleCars = showAllMode
    ? cars
    : cars.slice(startIndex, startIndex + pageSize);

  const pageRangeStart = cars.length === 0 ? 0 : startIndex + 1;
  const pageRangeEnd = showAllMode
    ? cars.length
    : Math.min(startIndex + pageSize, cars.length);

  const getPageNumbers = (): number[] => {
    if (totalPages <= 7) {
      return Array.from({length: totalPages}, (_, i) => i + 1);
    }
    const pages = new Set<number>([
      1,
      totalPages,
      safePage - 1,
      safePage,
      safePage + 1,
    ]);
    return Array.from(pages)
      .filter((p) => p >= 1 && p <= totalPages)
      .sort((a, b) => a - b);
  };

  return (
    <section
      id="catalog"
      className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="flex flex-col gap-4 border-b border-[#1e2430] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-[#d5a84f] uppercase">
            Curated Inventory
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
            Vehicle Catalog
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="font-mono text-xs tabular-nums text-[#a5aab5]">
            Showing {pageRangeStart}–{pageRangeEnd} of {cars.length} matching (
            {totalCount} total)
          </p>
          {showAllMode ? (
            <button
              type="button"
              onClick={onTogglePaginatedMode}
              className="cursor-pointer rounded-md border border-[#252c3a] bg-[#12161f] px-3.5 py-2 text-xs font-medium text-[#d0d4dc] transition-colors duration-150 hover:border-[#d5a84f]/60 hover:text-[#f4f3ef] whitespace-nowrap"
            >
              Paginated View ({pageSize}/page)
            </button>
          ) : (
            <button
              type="button"
              onClick={onRequestViewAllCars}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#d5a84f]/60 bg-[#141922] px-3.5 py-2 text-xs font-semibold text-[#d5a84f] transition-colors duration-150 hover:bg-[#d5a84f] hover:text-[#090b10] whitespace-nowrap"
            >
              <span>View All Cars</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter by marque"
            className="flex flex-wrap items-center gap-2"
          >
            {brandOptions.map((brand) => {
              const isActive = selectedBrand === brand;
              const count =
                brand === 'All' ? totalCount : BRAND_COUNTS[brand];
              return (
                <button
                  key={brand}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectBrand(brand)}
                  className={`cursor-pointer rounded-md border px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f] ${
                    isActive
                      ? 'border-[#d5a84f] bg-[#d5a84f] text-[#090b10]'
                      : 'border-[#252c3a] bg-[#12161f] text-[#d0d4dc] hover:border-[#d5a84f]/60 hover:text-[#f4f3ef]'
                  }`}
                >
                  {brand === 'All' ? 'All Brands' : brand}{' '}
                  <span className="font-mono tabular-nums opacity-80">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-color"
                className="text-xs font-medium text-[#a5aab5] whitespace-nowrap"
              >
                Color
              </label>
              <select
                id="catalog-color"
                value={selectedColor}
                onChange={(e) => onSelectColor(e.target.value as ColorFilter)}
                className="cursor-pointer rounded-md border border-[#252c3a] bg-[#12161f] px-3 py-2 text-xs font-medium text-[#f4f3ef] focus:border-[#d5a84f] focus:outline-none"
              >
                <option value="All">All Colors</option>
                {COLOR_FAMILIES.map((family) => (
                  <option key={family} value={family}>
                    {family}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort"
                className="text-xs font-medium text-[#a5aab5] whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="cursor-pointer rounded-md border border-[#252c3a] bg-[#12161f] px-3 py-2 text-xs font-medium text-[#f4f3ef] focus:border-[#d5a84f] focus:outline-none"
              >
                <option value="featured">Curated Order</option>
                <option value="power-desc">Horsepower: High to Low</option>
                <option value="price-desc">MSRP: High to Low</option>
                <option value="price-asc">MSRP: Low to High</option>
                <option value="alpha">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-6">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8c92a0]"
              strokeWidth={1.75}
            />
            <input
              id="search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search model, marque, paint finish, or powertrain..."
              aria-label="Search car model, brand, or color"
              className="w-full rounded-md border border-[#252c3a] bg-[#12161f] py-3 pr-10 pl-11 text-sm text-[#f4f3ef] placeholder-[#7c8290] transition-colors duration-150 focus:border-[#d5a84f] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded p-1 text-[#8c92a0] hover:text-[#f4f3ef]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-md border border-[#1f2532] bg-[#0e1219] p-1 lg:col-span-6 lg:justify-between"
            aria-label="Filter by body style"
          >
            {BODY_STYLES.map((style) => {
              const active = selectedStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() => onSelectStyle(style)}
                  className={`flex-1 cursor-pointer rounded px-2.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1c222e] text-[#d5a84f]'
                      : 'text-[#9aa0ac] hover:text-[#f4f3ef]'
                  }`}
                >
                  {style === 'All' ? 'All Styles' : style}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {cars.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#222834] bg-[#11151d] px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold text-[#f4f3ef]">
            No matching vehicles in the current view
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#a5aab5]">
            Adjust your marque filter, color selection, body style, or search
            keywords to inspect the complete 500-car collection.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 cursor-pointer rounded-md bg-[#d5a84f] px-5 py-2.5 text-xs font-semibold text-[#090b10] transition-colors duration-150 hover:bg-[#e1ba68]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleCars.map((car) => {
              const isSaved = shortlistIds.includes(car.id);
              return (
                <article
                  key={car.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#222834] bg-[#11151d] transition-all duration-200 [content-visibility:auto] [contain-intrinsic-size:480px] hover:-translate-y-0.5 hover:border-[#d5a84f]/60"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0c0f15]">
                    <VehicleImage
                      src={car.image}
                      alt={`${car.year} ${car.brand} ${car.model} in ${car.paintName}`}
                      brand={car.brand}
                      model={car.model}
                      paintHex={car.paintHex}
                      colorFamily={car.colorFamily}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11151d] via-transparent to-transparent opacity-60"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#a5aab5]">
                      <div className="flex items-center gap-2 truncate">
                        <span className="font-semibold tracking-wider text-[#d5a84f] uppercase">
                          {car.brand}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {car.year}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{car.bodyStyle}</span>
                      </div>
                      <span className="font-mono tabular-nums text-[#d0d4dc] shrink-0">
                        {formatCurrency(car.priceUsd)}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f4f3ef]">
                      {car.model}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-xs text-[#d0d4dc]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 14 14"
                        className="h-3.5 w-3.5 shrink-0 rounded-[3px] ring-1 ring-white/20"
                      >
                        <rect
                          width="14"
                          height="14"
                          rx="3"
                          fill={car.paintHex}
                        />
                      </svg>
                      <span className="truncate">{car.paintName}</span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#a5aab5]">
                      {car.description}
                    </p>

                    <div className="mt-5 flex items-center gap-3 border-t border-[#1e2430] pt-4 font-mono text-xs tabular-nums text-[#d0d4dc]">
                      <span className="shrink-0">{car.horsepower} hp</span>
                      <span aria-hidden="true" className="text-[#4a5263]">
                        /
                      </span>
                      <span className="shrink-0">{car.zeroToSixty} 0–60</span>
                      <span aria-hidden="true" className="text-[#4a5263]">
                        /
                      </span>
                      <span className="truncate">{car.specs}</span>
                    </div>

                    <div className="mt-5 flex items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectCar(car)}
                        className="flex-1 cursor-pointer rounded-md border border-[#d5a84f]/70 bg-transparent px-4 py-2.5 text-xs font-semibold tracking-wide text-[#d5a84f] transition-colors duration-150 hover:bg-[#d5a84f] hover:text-[#090b10] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleShortlist(car.id)}
                        aria-label={
                          isSaved
                            ? `Remove ${car.brand} ${car.model} from shortlist`
                            : `Save ${car.brand} ${car.model} to shortlist`
                        }
                        aria-pressed={isSaved}
                        className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f] ${
                          isSaved
                            ? 'border-[#d5a84f] bg-[#d5a84f]/15 text-[#d5a84f]'
                            : 'border-[#252c3a] bg-[#141923] text-[#a5aab5] hover:border-[#d5a84f]/60 hover:text-[#f4f3ef]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination & View All Cars Footer */}
          {!showAllMode && totalPages > 1 && (
            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#1e2430] pt-8 sm:flex-row">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => onPageChange(safePage - 1)}
                  className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-md border border-[#252c3a] bg-[#12161f] px-3 text-xs font-medium text-[#d0d4dc] transition-colors hover:border-[#d5a84f]/60 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-1">
                  {getPageNumbers().map((pageNum, idx, arr) => {
                    const prevNum = arr[idx - 1];
                    const showEllipsis = prevNum && pageNum - prevNum > 1;
                    return (
                      <span key={pageNum} className="flex items-center gap-1">
                        {showEllipsis && (
                          <span className="px-1.5 text-xs text-[#6e7482]">
                            …
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => onPageChange(pageNum)}
                          aria-current={
                            pageNum === safePage ? 'page' : undefined
                          }
                          className={`h-10 min-w-10 cursor-pointer rounded-md border px-3 font-mono text-xs tabular-nums transition-colors ${
                            pageNum === safePage
                              ? 'border-[#d5a84f] bg-[#d5a84f] font-semibold text-[#090b10]'
                              : 'border-[#252c3a] bg-[#12161f] text-[#d0d4dc] hover:border-[#d5a84f]/60'
                          }`}
                        >
                          {pageNum}
                        </button>
                      </span>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => onPageChange(safePage + 1)}
                  className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-md border border-[#252c3a] bg-[#12161f] px-3 text-xs font-medium text-[#d0d4dc] transition-colors hover:border-[#d5a84f]/60 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={onRequestViewAllCars}
                className="cursor-pointer rounded-md border border-[#d5a84f]/70 bg-transparent px-5 py-2.5 text-xs font-semibold text-[#d5a84f] transition-colors duration-150 hover:bg-[#d5a84f] hover:text-[#090b10] whitespace-nowrap"
              >
                View All Cars ({cars.length})
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
