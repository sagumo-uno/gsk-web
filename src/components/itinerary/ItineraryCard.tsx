type ItineraryItem = {
  _id: string;
  title: string;
  description: string;
  date: string;
  status: 'pending' | 'in_progress' | 'completed';
  clientApproved: boolean;
};

type ItineraryCardProps = {
  item: ItineraryItem;
  onRequestApprove: (item: ItineraryItem) => void;
};

const statusColors = {
  pending: { bg: 'bg-gray-100', text: 'text-gray-600', label: 'Pending' },
  in_progress: { bg: 'bg-amber-50', text: 'text-amber-800', label: 'In Progress' },
  completed: { bg: 'bg-emerald-50', text: 'text-emerald-800', label: 'Completed' },
} as const;

export default function ItineraryCard({ item, onRequestApprove }: ItineraryCardProps) {
  const status = statusColors[item.status];

  return (
    <article className="group relative mb-4 rounded-2xl border border-gray-200 bg-white p-5 md:p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-amber-200/80 hover:-translate-y-0.5">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/[0.04] via-transparent to-orange-500/[0.04] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex justify-between items-start mb-3 gap-3">
        <h3 className="text-base font-semibold text-black leading-snug">{item.title}</h3>
        <span
          className={`text-[11px] px-2.5 py-1 rounded-full whitespace-nowrap font-medium ring-1 ring-inset ring-black/5 ${status.bg} ${status.text}`}
        >
          {status.label}
        </span>
      </div>

      <p className="relative text-sm text-gray-600 mb-3 leading-relaxed">{item.description}</p>
      <p className="relative text-xs text-gray-400 mb-5 uppercase tracking-wider font-medium">{item.date}</p>

      {item.status === 'completed' && !item.clientApproved && (
        <button
          type="button"
          onClick={() => onRequestApprove(item)}
          className="relative w-full sm:w-auto px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 shadow-md shadow-amber-500/20 transition-all"
        >
          Confirm and approve
        </button>
      )}

      {item.clientApproved && (
        <p className="relative text-xs text-emerald-800 font-medium bg-emerald-50 ring-1 ring-emerald-200/80 inline-flex px-3 py-1.5 rounded-full">
          Approved by you
        </p>
      )}
    </article>
  );
}
