import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, Trash2, X} from 'lucide-react';
import {CarModel, formatCurrency} from '../data/cars';
import {createInquiry} from '../lib/autoverseDb';
import {VehicleImage} from './VehicleImage';

interface ShortlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  shortlistedCars: CarModel[];
  onRemoveCar: (carId: string) => void;
  onClearShortlist: () => void;
  onInspectCar: (car: CarModel) => void;
  userId: string | null;
  userEmail: string | null;
  onInquirySubmitted: () => void;
  onOpenAuth?: () => void;
}

export function ShortlistDrawer({
  isOpen,
  onClose,
  shortlistedCars,
  onRemoveCar,
  onClearShortlist,
  onInspectCar,
  userId,
  userEmail,
  onInquirySubmitted,
  onOpenAuth,
}: ShortlistDrawerProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(userEmail ?? '');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (userEmail && !email) {
      setEmail(userEmail);
    }
  }, [userEmail, email]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalEstimatedMsrp = shortlistedCars.reduce(
    (sum, car) => sum + car.priceUsd,
    0,
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !notes.trim()) return;

    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const result = await createInquiry({
        userId,
        source: 'shortlist_drawer',
        topic: 'Shortlist Inquiry',
        fullName,
        email,
        subjectRef: shortlistedCars
          .map((car) => `${car.brand} ${car.model}`)
          .join(', '),
        vehicleIds: shortlistedCars.map((car) => car.id),
        message: notes,
      });

      setSubmittedRef(result.referenceCode);
      onInquirySubmitted();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit shortlist inquiry right now.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setSubmitError(null);
    setFullName('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#05070b]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Shortlist and Inquiry"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-[#222834] bg-[#0e1219]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1e2430] px-6 py-5">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#d5a84f] uppercase">
              Saved Garage
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#f4f3ef]">
              Saved Shortlist ({shortlistedCars.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist drawer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#252c3a] bg-[#141923] text-[#d0d4dc] hover:border-[#d5a84f] hover:text-[#f4f3ef]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {!userId && onOpenAuth && (
            <div className="mb-4 flex items-center justify-between rounded-lg border border-[#1e2430] bg-[#12161f] px-4 py-3 text-xs">
              <span className="text-[#a5aab5]">
                Sign in to sync your shortlist across devices.
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
                className="cursor-pointer font-semibold text-[#d5a84f] hover:underline whitespace-nowrap shrink-0 ml-3"
              >
                Sign In
              </button>
            </div>
          )}

          {shortlistedCars.length === 0 ? (
            <div className="rounded-xl border border-[#1e2430] bg-[#12161f] p-6 text-center">
              <p className="font-display text-xl font-semibold text-[#f4f3ef]">
                Your shortlist is currently empty
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#a5aab5]">
                Bookmark vehicles from the catalog to compare specifications or
                send an inquiry or feedback note below.
              </p>
            </div>
          ) : (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs text-[#a5aab5]">
                  Selected Vehicles
                </span>
                <button
                  type="button"
                  onClick={onClearShortlist}
                  className="cursor-pointer text-xs font-medium text-[#a5aab5] hover:text-[#d5a84f]"
                >
                  Clear All
                </button>
              </div>
              <ul className="space-y-3">
                {shortlistedCars.map((car) => (
                  <li
                    key={car.id}
                    className="flex items-center gap-4 rounded-lg border border-[#222834] bg-[#12161f] p-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onInspectCar(car);
                      }}
                      className="h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded bg-[#090b10]"
                    >
                      <VehicleImage
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        brand={car.brand}
                        model={car.model}
                        paintHex={car.paintHex}
                        colorFamily={car.colorFamily}
                        className="h-full w-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold tracking-wider text-[#d5a84f] uppercase">
                        {car.brand}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onInspectCar(car);
                        }}
                        className="cursor-pointer truncate text-left text-sm font-semibold text-[#f4f3ef] hover:text-[#d5a84f]"
                      >
                        {car.model}
                      </button>
                      <p className="mt-0.5 truncate font-mono text-xs tabular-nums text-[#a5aab5]">
                        {car.paintName} · {formatCurrency(car.priceUsd)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveCar(car.id)}
                      aria-label={`Remove ${car.brand} ${car.model}`}
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded text-[#8c92a0] hover:bg-[#1a202c] hover:text-[#f4f3ef]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-[#1e2430] pt-4 text-xs">
                <span className="text-[#a5aab5]">Combined Portfolio MSRP</span>
                <span className="font-mono text-sm font-medium tabular-nums text-[#f4f3ef]">
                  {formatCurrency(totalEstimatedMsrp)}
                </span>
              </div>
            </div>
          )}

          {/* Shortlist Inquiry & Feedback Form */}
          <div className="mt-8 border-t border-[#1e2430] pt-6">
            <h3 className="font-display text-2xl font-semibold text-[#f4f3ef]">
              Shortlist Inquiry &amp; Feedback
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#a5aab5]">
              Ask about specifications or share feedback regarding any
              shortlisted vehicle.
            </p>

            {submittedRef ? (
              <div className="mt-5 rounded-xl border border-[#d5a84f]/50 bg-[#141922] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#d5a84f]" />
                  <div>
                    <p className="text-sm font-semibold text-[#f4f3ef]">
                      Inquiry {submittedRef} Received
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#a5aab5]">
                      Thank you, {fullName}. Our team will follow up at{' '}
                      <span className="text-[#f4f3ef]">{email}</span>
                      {shortlistedCars.length > 0
                        ? ` regarding your ${shortlistedCars.length} shortlisted vehicle${
                            shortlistedCars.length > 1 ? 's' : ''
                          }.`
                        : '.'}
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-4 cursor-pointer text-xs font-semibold text-[#d5a84f] hover:underline"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#d0d4dc]"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Julian Vance"
                    className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#12161f] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#d0d4dc]"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#12161f] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-xs font-medium text-[#d0d4dc]"
                  >
                    Feedback or Notes
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={3}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share feedback or ask about your shortlisted vehicles..."
                    className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#12161f] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
                  />
                </div>

                {submitError && (
                  <p className="rounded-md border border-red-500/40 bg-red-950/30 px-3 py-2 text-xs text-red-200">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer rounded-md bg-[#d5a84f] px-5 py-3 text-xs font-semibold tracking-wide text-[#090b10] transition-colors duration-150 hover:bg-[#e1ba68] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
                >
                  {isSubmitting
                    ? 'Submitting...'
                    : 'Submit Shortlist Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
