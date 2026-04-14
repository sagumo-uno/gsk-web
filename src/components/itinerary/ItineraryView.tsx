import { useEffect, useId, useRef, useState } from 'react';
import { CalendarDays, Clock3, Flag, ListChecks, Mail, MapPin, X } from 'lucide-react';

const CONTACT_PHONE_DISPLAY = '+254 721 223 887';
const CONTACT_PHONE_TEL = '+254721223887';
const CONTACT_EMAIL = 'globalshiftskenya@sagumo.com';
import ItineraryCard from './ItineraryCard';
import { approveItineraryItem, getItineraryByEmail } from '../../lib/api';

type ItineraryItem = {
  _id: string;
  title: string;
  description: string;
  date: string;
  status: 'pending' | 'in_progress' | 'completed';
  clientApproved: boolean;
};

type ItineraryData = {
  _id: string;
  clientName: string;
  items: ItineraryItem[];
  durationOfStay?: string;
  arrivalDate?: string;
  kickoffDate?: string;
};

type ItineraryViewProps = {
  email: string;
  token: string;
  onSessionExpired?: () => void;
};

export default function ItineraryView({ email, token, onSessionExpired }: ItineraryViewProps) {
  const [itinerary, setItinerary] = useState<ItineraryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [approveTarget, setApproveTarget] = useState<ItineraryItem | null>(null);
  const [approveSubmitting, setApproveSubmitting] = useState(false);
  const [approveError, setApproveError] = useState('');
  const [approveAuthExpired, setApproveAuthExpired] = useState(false);
  const approveModalTitleId = useId();
  const approveModalDescId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setLoading(true);
    setError('');
    setNotFound(false);
    setSessionExpired(false);

    getItineraryByEmail(email, token)
      .then(async (res) => {
        if (res.status === 401) {
          setSessionExpired(true);
          setItinerary(null);
          return;
        }
        if (res.status === 404) {
          setNotFound(true);
          setItinerary(null);
          return;
        }
        if (!res.ok) {
          setError('We could not load your itinerary right now. Please try again.');
          setItinerary(null);
          return;
        }

        const data = (await res.json()) as ItineraryData;
        if (!data || !Array.isArray(data.items)) {
          setError('We could not load your itinerary right now. Please try again.');
          setItinerary(null);
          return;
        }

        setItinerary(data);
      })
      .catch(() => {
        setError('We could not load your itinerary right now. Please try again.');
        setItinerary(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [email, token]);

  useEffect(() => {
    if (!approveTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !approveSubmitting) {
        setApproveTarget(null);
        setApproveError('');
      }
    };
    document.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [approveTarget, approveSubmitting]);

  const closeApproveModal = () => {
    if (approveSubmitting) return;
    setApproveTarget(null);
    setApproveError('');
    setApproveAuthExpired(false);
  };

  const confirmApprove = async () => {
    if (!itinerary || !approveTarget) return;
    setApproveSubmitting(true);
    setApproveError('');
    setApproveAuthExpired(false);
    try {
      const res = await approveItineraryItem(itinerary._id, approveTarget._id, token);
      if (res.status === 401) {
        setApproveAuthExpired(true);
        setApproveError('Your session has expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
        const msg = data.error || data.message || 'We could not record your approval. Please try again.';
        setApproveError(msg);
        return;
      }
      const raw = await res.text();
      let updated: ItineraryData | null = null;
      if (raw) {
        try {
          updated = JSON.parse(raw) as ItineraryData;
        } catch {
          updated = null;
        }
      }
      if (updated && Array.isArray(updated.items)) {
        setItinerary(updated);
        setApproveTarget(null);
        return;
      }
      const refresh = await getItineraryByEmail(email, token);
      if (refresh.ok) {
        const data = (await refresh.json()) as ItineraryData;
        if (data && Array.isArray(data.items)) {
          setItinerary(data);
          setApproveTarget(null);
          return;
        }
      }
      setApproveError('Approval may have succeeded, but we could not refresh your itinerary. Please reload the page.');
    } catch {
      setApproveError('We could not record your approval. Please try again.');
    } finally {
      setApproveSubmitting(false);
    }
  };

  const approvedCount = itinerary?.items.filter((i) => i.clientApproved).length || 0;
  const totalCount = itinerary?.items.length || 0;
  const completedCount = itinerary?.items.filter((i) => i.status === 'completed').length || 0;
  const progress = totalCount > 0 ? Math.round((approvedCount / totalCount) * 100) : 0;
  const arrivalDate = itinerary?.arrivalDate || 'To be confirmed';
  const kickoffDate = itinerary?.kickoffDate || 'To be confirmed';
  const durationOfStay = itinerary?.durationOfStay || 'To be confirmed';

  if (loading) {
    return (
      <div className="relative min-h-screen bg-gradient-to-b from-stone-50 to-white">
        <div className="minimal-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden />
        <div className="relative max-w-3xl mx-auto px-6 py-12 md:py-16 animate-pulse">
          <div className="h-4 w-36 bg-gray-200 rounded-lg mb-4" />
          <div className="h-12 w-[80%] max-w-md bg-gray-200 rounded-xl mb-4" />
          <div className="h-4 w-full max-w-xl bg-gray-200 rounded-lg mb-10" />
          <div className="h-28 w-full bg-gray-100 rounded-2xl border border-gray-200 mb-8" />
          <div className="space-y-4">
            <div className="h-40 w-full bg-gray-100 rounded-2xl border border-gray-200" />
            <div className="h-40 w-full bg-gray-100 rounded-2xl border border-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="relative min-h-screen bg-gradient-to-b from-stone-50 to-white">
        <div className="minimal-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden />
        <div className="relative max-w-lg mx-auto px-6 py-24 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 text-amber-700">
            <MapPin className="w-7 h-7" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl text-black mb-3">No itinerary found</h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            We could not find an itinerary for <span className="font-medium text-black">{email}</span>.
            <br />
            Please contact Global Shift Kenya to get your itinerary set up.
          </p>
                   <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-8 inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-orange-600 transition-all"
          >
            Contact support
          </a>
        </div>
      </div>
    );
  }

  if (sessionExpired) {
    return (
      <div className="relative min-h-screen bg-gradient-to-b from-stone-50 to-white">
        <div className="minimal-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden />
        <div className="relative max-w-lg mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-3xl md:text-4xl text-black mb-3">Session expired</h1>
          <p className="text-sm text-gray-600 mb-8">Sign in again to view your itinerary.</p>
          {onSessionExpired && (
            <button
              type="button"
              onClick={onSessionExpired}
              className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-orange-600 transition-all"
            >
              Back to sign in
            </button>
          )}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative min-h-screen bg-gradient-to-b from-stone-50 to-white">
        <div className="minimal-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden />
        <div className="relative max-w-lg mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-3xl md:text-4xl text-black mb-3">Unable to load itinerary</h1>
          <p className="text-sm text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!itinerary) {
    return (
      <div className="relative min-h-screen bg-gradient-to-b from-stone-50 to-white">
        <div className="minimal-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden />
        <p className="relative text-center pt-24 text-gray-500">Itinerary not found.</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-stone-50 pb-24">
      <div className="minimal-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden />

      <div className="relative max-w-3xl mx-auto px-6 pt-6 md:pt-8">
        <div className="sticky top-0 z-30 -mx-6 px-6 pt-2 pb-4 bg-stone-50/95 backdrop-blur-md border-b border-gray-200/60">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600" />
            <div className="p-5 md:p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-gray-500 mb-2">Global Shift Kenya</p>
                  <h1 className="font-display text-3xl sm:text-4xl text-black leading-tight">
                    Welcome, {itinerary.clientName}
                  </h1>
                  <p className="mt-2 text-sm text-gray-600 max-w-xl leading-relaxed">
                    Your relocation timeline in one place. Approve each completed milestone as your move progresses.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3 md:min-w-[270px]">
                  <div className="rounded-xl bg-stone-50 border border-gray-200 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-gray-500">Completed</p>
                    <p className="text-base font-semibold text-black tabular-nums">{completedCount}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 border border-gray-200 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-gray-500">Approved</p>
                    <p className="text-base font-semibold text-black tabular-nums">{approvedCount}</p>
                  </div>
                  <div className="col-span-2 rounded-xl bg-stone-50 border border-gray-200 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-gray-500">Client email</p>
                    <p className="text-sm font-medium text-black truncate">{email}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-stone-50 px-3.5 py-2.5">
                <div className="inline-flex items-center gap-2 text-xs text-gray-700">
                  <Mail className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="truncate max-w-[220px] sm:max-w-none">{email}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-gray-700">
                  <ListChecks className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="tabular-nums">{totalCount}</span>
                  <span>items</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-md shadow-black/[0.03]">
          <div className="flex justify-between mb-3 text-sm">
            <span className="text-gray-600">Overall progress</span>
            <span className="font-semibold text-black tabular-nums">
              {approvedCount} / {totalCount} approved
            </span>
          </div>
          <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2 tabular-nums">{progress}% approved</p>
        </div>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-md shadow-black/[0.03]">
          <h2 className="font-display text-xl text-black mb-5 flex items-center gap-2">
            <span className="h-px flex-1 max-w-8 bg-gradient-to-r from-amber-500/70 to-transparent rounded-full" />
            Critical information
            <span className="h-px flex-1 max-w-8 bg-gradient-to-l from-amber-500/70 to-transparent rounded-full" />
          </h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { icon: CalendarDays, label: 'Arrival date', value: arrivalDate },
              { icon: Flag, label: 'Kickoff date', value: kickoffDate },
              { icon: Clock3, label: 'Duration of stay', value: durationOfStay },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-gray-200 bg-stone-50/80 px-4 py-4 hover:border-amber-300/60 transition-colors"
              >
                <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 text-amber-600" />
                  {label}
                </p>
                <p className="text-sm font-semibold text-black">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <h2 className="font-display text-lg text-black mb-4 px-1">Your tasks</h2>
          {itinerary.items.map((item) => (
            <ItineraryCard
              key={item._id}
              item={item}
              onRequestApprove={(i) => {
                setApproveError('');
                setApproveAuthExpired(false);
                setApproveTarget(i);
              }}
            />
          ))}
        </div>

        <p className="text-[11px] text-gray-400 mt-14 text-center tracking-wide pb-2">A Sagumo Company</p>
      </div>

      {approveTarget && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            aria-label="Close dialog"
            onClick={closeApproveModal}
            disabled={approveSubmitting}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={approveModalTitleId}
            aria-describedby={approveModalDescId}
            className="relative w-full max-w-md rounded-2xl border border-gray-200 bg-white shadow-xl shadow-black/15"
          >
            <div className="flex items-start justify-between gap-3 p-5 md:p-6 border-b border-gray-100">
              <h2 id={approveModalTitleId} className="font-display text-lg text-black pr-2">
                Approve this milestone?
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeApproveModal}
                disabled={approveSubmitting}
                className="shrink-0 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 md:p-6 pt-4">
              <p id={approveModalDescId} className="text-sm text-gray-600 leading-relaxed">
                You are confirming that <span className="font-medium text-black">{approveTarget.title}</span> is
                complete and accurate. This updates your progress for Global Shift Kenya.
              </p>
              {approveError && (
                <p className="mt-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {approveError}
                </p>
              )}
              <div className="mt-6 flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
                {approveAuthExpired && onSessionExpired ? (
                  <>
                    <button
                      type="button"
                      onClick={closeApproveModal}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-800 hover:bg-gray-50"
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      onClick={onSessionExpired}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 shadow-md shadow-amber-500/20"
                    >
                      Sign in again
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={closeApproveModal}
                      disabled={approveSubmitting}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-800 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={confirmApprove}
                      disabled={approveSubmitting}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 shadow-md shadow-amber-500/20 disabled:opacity-60"
                    >
                      {approveSubmitting ? 'Saving…' : 'Yes, approve'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_24px_rgba(0,0,0,0.06)]"
        role="contentinfo"
      >
        <div className="max-w-3xl mx-auto px-4 py-3 sm:py-3.5 text-center text-sm text-gray-700">
          <span className="hidden sm:inline">Have any questions? Call </span>
          <span className="sm:hidden">Questions? Call </span>
          <a href={`tel:${CONTACT_PHONE_TEL}`} className="font-medium text-black hover:text-amber-700 whitespace-nowrap">
            {CONTACT_PHONE_DISPLAY}
          </a>
          <span className="text-gray-400 mx-1.5">or</span>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-black hover:text-amber-700 break-all sm:break-normal">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
}
