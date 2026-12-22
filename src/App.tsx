import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {User} from '@supabase/supabase-js';
import {AuthModal} from './components/AuthModal';
import {
  BodyStyleFilter,
  BrandFilter,
  CatalogSection,
  ColorFilter,
  SortOption,
} from './components/CatalogSection';
import {CarDetailModal} from './components/CarDetailModal';
import {Hero} from './components/Hero';
import {InquireSection, InquiryTopic} from './components/InquireSection';
import {MarquesSection} from './components/MarquesSection';
import {Navbar} from './components/Navbar';
import {ShortlistDrawer} from './components/ShortlistDrawer';
import {BrandName, CARS, CarModel} from './data/cars';
import {
  clearUserShortlist,
  deleteShortlistCar,
  fetchUserInquiries,
  PersistedInquiry,
  syncLocalShortlistToSupabase,
  upsertShortlistCar,
} from './lib/autoverseDb';
import {supabase} from './lib/supabase';

const SHORTLIST_STORAGE_KEY = 'autoverse_shortlist_v1';
const PAGE_SIZE = 24;

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState<BrandFilter>('All');
  const [selectedStyle, setSelectedStyle] = useState<BodyStyleFilter>('All');
  const [selectedColor, setSelectedColor] = useState<ColorFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllMode, setShowAllMode] = useState(false);

  const [activeCar, setActiveCar] = useState<CarModel | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [supabaseUser, setSupabaseUser] = useState<User | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<PersistedInquiry[]>([]);

  const [inquirePrefillVehicle, setInquirePrefillVehicle] = useState('');
  const [inquirePrefillTopic, setInquirePrefillTopic] =
    useState<InquiryTopic>('Feedback');

  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const shortlistIdsRef = useRef<string[]>(shortlistIds);
  shortlistIdsRef.current = shortlistIds;

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SHORTLIST_STORAGE_KEY,
        JSON.stringify(shortlistIds),
      );
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [shortlistIds]);

  const refreshUserInquiries = useCallback(async (userId: string) => {
    try {
      const inquiries = await fetchUserInquiries(userId);
      setSavedInquiries(inquiries);
    } catch {
      // Keep UI responsive if inquiries fail to fetch
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;

    let active = true;

    const syncForUser = async (user: User | null) => {
      if (!active) return;
      setSupabaseUser(user);
      if (!user) {
        setSavedInquiries([]);
        return;
      }

      try {
        const localCars = CARS.filter((car) =>
          shortlistIdsRef.current.includes(car.id),
        );
        const syncedIds = await syncLocalShortlistToSupabase(
          user.id,
          localCars,
        );
        if (active) {
          setShortlistIds(syncedIds);
        }
      } catch {
        // Keep local shortlist if Supabase sync fails
      }

      if (active) {
        await refreshUserInquiries(user.id);
      }
    };

    void supabase.auth.getSession().then(({data}) => {
      void syncForUser(data.session?.user ?? null);
    });

    const {data: subscriptionData} = supabase.auth.onAuthStateChange(
      (_event, session) => {
        void syncForUser(session?.user ?? null);
      },
    );

    return () => {
      active = false;
      subscriptionData.subscription.unsubscribe();
    };
  }, [refreshUserInquiries]);

  const filteredCars = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = CARS.filter((car) => {
      const matchesBrand =
        selectedBrand === 'All' || car.brand === selectedBrand;
      const matchesStyle =
        selectedStyle === 'All' || car.bodyStyle === selectedStyle;
      const matchesColor =
        selectedColor === 'All' || car.colorFamily === selectedColor;
      const matchesQuery =
        !query ||
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.paintName.toLowerCase().includes(query) ||
        car.colorFamily.toLowerCase().includes(query) ||
        String(car.year).includes(query) ||
        car.description.toLowerCase().includes(query) ||
        car.specs.toLowerCase().includes(query) ||
        car.powertrain.toLowerCase().includes(query);

      return matchesBrand && matchesStyle && matchesColor && matchesQuery;
    });

    if (sortBy === 'power-desc') {
      return [...matched].sort((a, b) => b.horsepower - a.horsepower);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === 'alpha') {
      return [...matched].sort((a, b) =>
        `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`),
      );
    }

    return matched;
  }, [selectedBrand, selectedStyle, selectedColor, searchQuery, sortBy]);

  const shortlistedCars = useMemo(
    () => CARS.filter((car) => shortlistIds.includes(car.id)),
    [shortlistIds],
  );

  const handleToggleShortlist = (carId: string) => {
    const isCurrentlySaved = shortlistIds.includes(carId);
    setShortlistIds((prev) =>
      isCurrentlySaved ? prev.filter((id) => id !== carId) : [...prev, carId],
    );

    if (supabaseUser) {
      if (isCurrentlySaved) {
        void deleteShortlistCar(supabaseUser.id, carId).catch(() => {});
      } else {
        const car = CARS.find((item) => item.id === carId);
        if (car) {
          void upsertShortlistCar(supabaseUser.id, car).catch(() => {});
        }
      }
    }
  };

  const handleRemoveShortlistCar = (carId: string) => {
    setShortlistIds((prev) => prev.filter((id) => id !== carId));
    if (supabaseUser) {
      void deleteShortlistCar(supabaseUser.id, carId).catch(() => {});
    }
  };

  const handleClearShortlist = () => {
    setShortlistIds([]);
    if (supabaseUser) {
      void clearUserShortlist(supabaseUser.id).catch(() => {});
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleInquirySubmitted = () => {
    if (supabaseUser) {
      void refreshUserInquiries(supabaseUser.id);
    }
  };

  const handleScrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({behavior: 'smooth'});
  };

  const handleScrollToInquire = () => {
    document.getElementById('inquire')?.scrollIntoView({behavior: 'smooth'});
  };

  const handleRequestViewAllCars = () => {
    setSelectedBrand('All');
    setSelectedStyle('All');
    setSelectedColor('All');
    setSearchQuery('');
    setShowAllMode(true);
    handleScrollToCatalog();
  };

  const handleInquireAboutCar = (car: CarModel) => {
    setActiveCar(null);
    setInquirePrefillVehicle(
      `${car.year} ${car.brand} ${car.model} (${car.paintName})`,
    );
    setInquirePrefillTopic('Feedback');
    handleScrollToInquire();
  };

  const handleFilterByMarque = (brand: BrandName) => {
    setSelectedBrand(brand);
    setSelectedStyle('All');
    setCurrentPage(1);
    handleScrollToCatalog();
  };

  const handleSelectBrand = (brand: BrandFilter) => {
    setSelectedBrand(brand);
    setCurrentPage(1);
  };

  const handleSelectStyle = (style: BodyStyleFilter) => {
    setSelectedStyle(style);
    setCurrentPage(1);
  };

  const handleSelectColor = (color: ColorFilter) => {
    setSelectedColor(color);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value: SortOption) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    handleScrollToCatalog();
  };

  const handleResetFilters = () => {
    setSelectedBrand('All');
    setSelectedStyle('All');
    setSelectedColor('All');
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#090b10] text-[#f4f3ef]">
      <Navbar
        shortlistCount={shortlistIds.length}
        onOpenShortlist={() => setIsDrawerOpen(true)}
        userEmail={supabaseUser?.email ?? null}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSignOut={() => void handleSignOut()}
      />

      <main>
        <Hero
          onExploreCatalog={handleScrollToCatalog}
          onViewAllCars={handleRequestViewAllCars}
        />

        <CatalogSection
          cars={filteredCars}
          totalCount={CARS.length}
          selectedBrand={selectedBrand}
          onSelectBrand={handleSelectBrand}
          selectedStyle={selectedStyle}
          onSelectStyle={handleSelectStyle}
          selectedColor={selectedColor}
          onSelectColor={handleSelectColor}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          showAllMode={showAllMode}
          onPageChange={handlePageChange}
          onRequestViewAllCars={handleRequestViewAllCars}
          onTogglePaginatedMode={() => {
            setShowAllMode(false);
            setCurrentPage(1);
          }}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onSelectCar={setActiveCar}
          onResetFilters={handleResetFilters}
        />

        <MarquesSection onFilterByBrand={handleFilterByMarque} />

        <InquireSection
          prefilledVehicle={inquirePrefillVehicle}
          prefilledTopic={inquirePrefillTopic}
          userId={supabaseUser?.id ?? null}
          userEmail={supabaseUser?.email ?? null}
          savedInquiries={savedInquiries}
          onInquirySubmitted={handleInquirySubmitted}
        />
      </main>

      <footer className="border-t border-[#1c212c] bg-[#090b10] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#8c92a0] sm:flex-row lg:px-10">
          <p>© 2026 AUTOVERSE · The World of Automotive Excellence</p>
          <div className="flex items-center gap-6">
            <a
              href="#catalog"
              className="transition-colors hover:text-[#f4f3ef]"
            >
              Catalog
            </a>
            <a
              href="#marques"
              className="transition-colors hover:text-[#f4f3ef]"
            >
              Marques
            </a>
            <a
              href="#inquire"
              className="transition-colors hover:text-[#f4f3ef]"
            >
              Inquire
            </a>
            <button
              type="button"
              onClick={handleRequestViewAllCars}
              className="cursor-pointer transition-colors hover:text-[#d5a84f]"
            >
              View All Cars
            </button>
          </div>
        </div>
      </footer>

      <CarDetailModal
        car={activeCar}
        isSaved={activeCar ? shortlistIds.includes(activeCar.id) : false}
        onClose={() => setActiveCar(null)}
        onToggleShortlist={handleToggleShortlist}
        onInquireAboutCar={handleInquireAboutCar}
      />

      <ShortlistDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        shortlistedCars={shortlistedCars}
        onRemoveCar={handleRemoveShortlistCar}
        onClearShortlist={handleClearShortlist}
        onInspectCar={(car) => setActiveCar(car)}
        userId={supabaseUser?.id ?? null}
        userEmail={supabaseUser?.email ?? null}
        onInquirySubmitted={handleInquirySubmitted}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
}
