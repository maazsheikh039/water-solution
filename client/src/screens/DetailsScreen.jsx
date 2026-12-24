import { FileText } from 'lucide-react';
import { ProgressDots } from '../components/ProgressDots.jsx';
import { NavButtons } from '../components/NavButtons.jsx';

const MAX_LEN = 500;

export function DetailsScreen({
  t,
  isRtl,
  details,
  onChangeDetails,
  onBack,
  onNext,
}) {
  const remaining = MAX_LEN - details.length;

  return (
    <section className="flex flex-col flex-1 py-4">
      <ProgressDots currentStep={4} totalSteps={6} label={t.stepOf(4, 6)} />

      <div className="flex flex-col items-center text-center gap-2 mb-5">
        <div className="w-14 h-14 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center">
          <FileText className="w-8 h-8" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
          {t.step4Title}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium">{t.step4Hint}</p>
      </div>

      <div className="flex flex-col gap-2.5">
        <label htmlFor="details-textarea" className="sr-only">
          {t.step4Title}
        </label>
        <textarea
          id="details-textarea"
          rows={5}
          maxLength={MAX_LEN}
          value={details}
          onChange={(e) => onChangeDetails(e.target.value)}
          placeholder={t.detailsPlaceholder}
          className="w-full min-h-[160px] p-4 rounded-3xl bg-white border-[3px] border-[#BAE6FD] text-[#0F172A] text-[19px] font-medium placeholder:text-[#64748B] focus:border-[#0369A1] focus:outline-none resize-none"
        />
        <div className="flex items-center justify-between gap-2 px-1 text-[18px] text-[#334155] font-medium">
          <span>{t.skipNote}</span>
          <span className="font-num font-semibold shrink-0">
            {t.charsLeft(remaining)}
          </span>
        </div>
      </div>

      <NavButtons
        backLabel={t.back}
        nextLabel={t.next}
        onBack={onBack}
        onNext={onNext}
        isRtl={isRtl}
      />
    </section>
  );
}
