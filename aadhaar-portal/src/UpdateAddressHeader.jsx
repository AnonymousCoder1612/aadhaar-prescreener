export default function UpdateAddressHeader({ onBack }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-medium text-[#0b57a4] hover:underline"
          >
            ← Back to Update Services
          </button>
        )}
        <h2 className="mt-1 text-2xl font-bold text-slate-900">Update Address</h2>
        <p className="mt-0.5 text-sm text-slate-600">
          In-portal AI audit — official link unlocks only after a verified PASS.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
          ✓ No digits stored
        </span>
      </div>
    </div>
  );
}
