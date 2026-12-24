import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';

export function PlaceholderView({ title, body, backLabel, onBack, isRtl }) {
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  return (
    <section className="flex flex-col flex-1 justify-center items-center text-center gap-5 py-8">
      <div className="w-20 h-20 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center">
        <Clock className="w-11 h-11" strokeWidth={2.2} aria-hidden="true" />
      </div>
      <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
        {title}
      </h1>
      <p className="text-[19px] text-[#334155] max-w-xs leading-relaxed">
        {body}
      </p>
      <button
        id="placeholder-back-btn"
        type="button"
        onClick={onBack}
        className="tap-target w-full max-w-xs mt-4 px-6 rounded-2xl bg-[#0369A1] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#075985] transition-colors"
      >
        <BackIcon className="w-6 h-6 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        <span>{backLabel}</span>
      </button>
    </section>
  );
}
