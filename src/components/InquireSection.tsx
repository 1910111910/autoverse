import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, MessageSquare} from 'lucide-react';
import {BRANDS} from '../data/cars';
import {createInquiry, PersistedInquiry} from '../lib/autoverseDb';

export type InquiryTopic = 'Feedback';

interface InquireSectionProps {
  prefilledVehicle: string;
  prefilledTopic?: InquiryTopic;
  userId: string | null;
  userEmail: string | null;
  savedInquiries: PersistedInquiry[];
  onInquirySubmitted: () => void;
}

export function InquireSection({
  prefilledVehicle,
  prefilledTopic = 'Feedback',
  userId,
  userEmail,
  savedInquiries,
  onInquirySubmitted,
}: InquireSectionProps) {
  const [topic] = useState<InquiryTopic>(prefilledTopic);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(userEmail ?? '');
  const [subjectRef, setSubjectRef] = useState(prefilledVehicle);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<{
    id: string;
    topic: InquiryTopic;
    email: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledVehicle) {
      setSubjectRef(prefilledVehicle);
    }
  }, [prefilledVehicle]);

  useEffect(() => {
    if (userEmail && !email) {
      setEmail(userEmail);
    }
  }, [userEmail, email]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;

    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const result = await createInquiry({
        userId,
        source: 'inquire_section',
        topic,
        fullName,
        email,
        subjectRef,
        vehicleIds: [],
        message,
      });

      setSubmittedTicket({
        id: result.referenceCode,
        topic,
        email: email.trim(),
      });
      onInquirySubmitted();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit your feedback right now.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedTicket(null);
    setSubmitError(null);
    setMessage('');
    setSubjectRef('');
  };

  return (
    <section
      id="inquire"
      className="border-t border-[#1c212c] bg-[#090b10] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 rounded-xl border border-[#222834] bg-[#11151d] p-8 lg:grid-cols-12 lg:p-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#d5a84f] uppercase">
                <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
                <span>Feedback</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#f4f3ef] text-balance sm:text-4xl">
                Share Your Feedback
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#a5aab5]">
                Have thoughts or suggestions for AUTOVERSE? Share your feedback
                below and our team will review your message promptly.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#1e2430] pt-6 text-xs text-[#a5aab5]">
              <div className="flex items-center justify-between">
                <span>Feedback Desk</span>
                <span className="font-mono text-[#f4f3ef]">
                  concierge@autoverse.showroom
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Covered Marques</span>
                <span className="text-[#d0d4dc]">{BRANDS.join(' · ')}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedTicket ? (
              <div className="flex h-full flex-col justify-center rounded-xl border border-[#d5a84f]/50 bg-[#141923] p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#d5a84f]" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#d5a84f]">
                      Reference {submittedTicket.id} · {submittedTicket.topic}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#f4f3ef]">
                      Thank you — your feedback has been recorded
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#c2c6cf]">
                      We have logged your feedback{' '}
                      {subjectRef ? `regarding ${subjectRef} ` : ''}and will
                      respond to{' '}
                      <span className="font-medium text-[#f4f3ef]">
                        {submittedTicket.email}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 cursor-pointer rounded-md border border-[#d5a84f]/70 px-4 py-2 text-xs font-semibold text-[#d5a84f] transition-colors duration-150 hover:bg-[#d5a84f] hover:text-[#090b10]"
                    >
                      Submit More Feedback
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="feedback-name"
                      className="block text-xs font-medium text-[#d0d4dc]"
                    >
                      Full Name
                    </label>
                    <input
                      id="feedback-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#0d1118] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="feedback-email"
                      className="block text-xs font-medium text-[#d0d4dc]"
                    >
                      Email Address
                    </label>
                    <input
                      id="feedback-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#0d1118] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="feedback-vehicle"
                    className="block text-xs font-medium text-[#d0d4dc]"
                  >
                    Related Vehicle or Marque (Optional)
                  </label>
                  <input
                    id="feedback-vehicle"
                    type="text"
                    value={subjectRef}
                    onChange={(e) => setSubjectRef(e.target.value)}
                    placeholder="e.g. BMW M5, Porsche 911, or Catalog Filter"
                    className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#0d1118] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="feedback-message"
                    className="block text-xs font-medium text-[#d0d4dc]"
                  >
                    Feedback Details
                  </label>
                  <textarea
                    id="feedback-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your feedback or suggestions for AUTOVERSE..."
                    className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#0d1118] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
                  />
                </div>

                {submitError && (
                  <p className="rounded-md border border-red-500/40 bg-red-950/30 px-3.5 py-2.5 text-xs text-red-200">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer rounded-md bg-[#d5a84f] px-6 py-3 text-xs font-semibold tracking-wide text-[#090b10] transition-colors duration-150 hover:bg-[#e1ba68] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </form>
            )}
          </div>
        </div>

        {savedInquiries.length > 0 && (
          <div className="mt-8 rounded-xl border border-[#222834] bg-[#11151d] p-6 lg:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[#1e2430] pb-4">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#d5a84f] uppercase">
                  Account History
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#f4f3ef]">
                  Your Submitted Inquiries ({savedInquiries.length})
                </h3>
              </div>
            </div>
            <ul className="mt-4 divide-y divide-[#1e2430]">
              {savedInquiries.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1.5 py-4 first:pt-2 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="font-mono font-medium text-[#d5a84f]">
                        {item.reference_code}
                      </span>
                      <span className="font-semibold text-[#f4f3ef]">
                        {item.topic}
                      </span>
                      {item.subject_ref && (
                        <span className="text-[#a5aab5]">
                          · {item.subject_ref}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#c2c6cf]">
                      {item.message}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-[#8c92a0]">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
