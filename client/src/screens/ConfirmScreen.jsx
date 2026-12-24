import { AlertCircle, MapPin, Pencil, FileText } from 'lucide-react';
import { getProblemLabel } from '../i18n/strings.js';
import { ProblemIcon } from '../components/ProblemIcon.jsx';
import { ProgressDots } from '../components/ProgressDots.jsx';
import { NavButtons } from '../components/NavButtons.jsx';

export function ConfirmScreen({
  t,
  lang,
  isRtl,
  problemType,
  area,
  streetNumber,
  galiNumber,
  houseNumber,
  details,
  submitting,
  submitError,
  onEditStep,
  onBack,
  onSubmit,
}) {
  const areaName = area ? (lang === 'ur' ? area.nameUr : area.nameEn) : '';
  const problemLabel = getProblemLabel(problemType, lang);

  return (
    <section className="flex flex-col flex-1 py-4">
      <ProgressDots currentStep={5} totalSteps={6} label={t.stepOf(5, 6)} />

      <div className="text-center mb-5">
        <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
          {t.step5Title}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium mt-1">
          {t.step5Hint}
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        {/* Problem summary row */}
        <div className="p-4 rounded-3xl bg-white border-2 border-[#BAE6FD] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-14 h-14 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
              <ProblemIcon type={problemType} className="w-8 h-8" />
            </span>
            <div className="min-w-0">
              <p className="text-[18px] font-semibold text-[#334155]">
                {t.summaryProblem}
              </p>
              <p className="text-[21px] font-extrabold text-[#0F172A] leading-tight">
                {problemLabel}
              </p>
            </div>
          </div>
          <button
            id="confirm-edit-problem"
            type="button"
            onClick={() => onEditStep(2)}
            disabled={submitting}
            className="tap-target px-3.5 rounded-2xl border-2 border-[#0369A1] text-[#0369A1] font-bold flex items-center gap-1.5 hover:bg-[#E0F2FE] shrink-0"
          >
            <Pencil className="w-5 h-5" aria-hidden="true" />
            <span>{t.edit}</span>
          </button>
        </div>

        {/* Address summary row */}
        <div className="p-4 rounded-3xl bg-white border-2 border-[#BAE6FD] flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-11 h-11 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </span>
              <p className="text-[18px] font-bold text-[#334155]">
                {t.summaryAddress}
              </p>
            </div>
            <button
              id="confirm-edit-address"
              type="button"
              onClick={() => onEditStep(3)}
              disabled={submitting}
              className="tap-target px-3.5 rounded-2xl border-2 border-[#0369A1] text-[#0369A1] font-bold flex items-center gap-1.5 whitespace-nowrap hover:bg-[#E0F2FE] shrink-0"
            >
              <Pencil className="w-5 h-5" aria-hidden="true" />
              <span>{t.edit}</span>
            </button>
          </div>
          <div className="ps-1">
            <p className="text-[21px] font-extrabold text-[#0F172A] leading-snug">
              {areaName}
            </p>
            <p className="text-[18px] font-bold text-[#334155] leading-snug mt-0.5">
              {t.streetShort(streetNumber)} • {t.galiShort(galiNumber)} •{' '}
              {t.houseShort(houseNumber)}
            </p>
          </div>
        </div>

        {/* Details summary row */}
        <div className="p-4 rounded-3xl bg-white border-2 border-[#BAE6FD] flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-11 h-11 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" aria-hidden="true" />
              </span>
              <p className="text-[18px] font-bold text-[#334155]">
                {t.summaryDetails}
              </p>
            </div>
            <button
              id="confirm-edit-details"
              type="button"
              onClick={() => onEditStep(4)}
              disabled={submitting}
              className="tap-target px-3.5 rounded-2xl border-2 border-[#0369A1] text-[#0369A1] font-bold flex items-center gap-1.5 whitespace-nowrap hover:bg-[#E0F2FE] shrink-0"
            >
              <Pencil className="w-5 h-5" aria-hidden="true" />
              <span>{t.edit}</span>
            </button>
          </div>
          <p className="ps-1 text-[19px] font-bold text-[#0F172A] break-words leading-snug">
            {details.trim() ? details.trim() : t.noDetails}
          </p>
        </div>
      </div>

      {submitError ? (
        <div
          id="confirm-submit-error"
          role="alert"
          className="mt-4 p-4 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] flex items-start gap-3"
        >
          <AlertCircle className="w-7 h-7 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            {submitError.title ? (
              <strong className="text-[20px] font-extrabold leading-tight">
                {submitError.title}
              </strong>
            ) : null}
            <span className="text-[18px] font-semibold leading-snug">
              {submitError.message}
            </span>
          </div>
        </div>
      ) : null}

      <NavButtons
        backLabel={t.back}
        nextLabel={submitting ? t.submitting : t.submit}
        onBack={onBack}
        onNext={onSubmit}
        isSubmit
        loading={submitting}
        isRtl={isRtl}
      />
    </section>
  );
}
