import { ArrowLeft, ArrowRight, Loader2, Send } from 'lucide-react';

export function NavButtons({
  backLabel,
  nextLabel,
  onBack,
  onNext,
  nextDisabled = false,
  isSubmit = false,
  loading = false,
  isRtl = false,
}) {
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="grid grid-cols-2 gap-3 pt-6 mt-auto">
      <button
        id="wizard-back-btn"
        type="button"
        onClick={onBack}
        disabled={loading}
        className="tap-target px-4 rounded-2xl border-2 border-[#0369A1] bg-white text-[#0369A1] font-bold flex items-center justify-center gap-2 whitespace-nowrap hover:bg-[#E0F2FE] active:bg-[#BAE6FD] disabled:opacity-50 transition-colors"
      >
        <BackIcon className="w-6 h-6 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        <span>{backLabel}</span>
      </button>

      <button
        id="wizard-next-btn"
        type="button"
        onClick={onNext}
        disabled={nextDisabled || loading}
        className="tap-target px-4 rounded-2xl bg-[#0369A1] text-white font-bold flex items-center justify-center gap-2 whitespace-nowrap hover:bg-[#075985] active:bg-[#075985] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? (
          <Loader2 className="w-6 h-6 animate-spin shrink-0" aria-hidden="true" />
        ) : null}
        <span>{nextLabel}</span>
        {!loading && isSubmit ? (
          <Send className="w-5 h-5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
        ) : null}
        {!loading && !isSubmit ? (
          <NextIcon className="w-6 h-6 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        ) : null}
      </button>
    </div>
  );
}
