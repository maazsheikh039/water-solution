import { Check, AlertCircle } from 'lucide-react';
import { PROBLEMS } from '../i18n/strings.js';
import { ProblemIcon } from '../components/ProblemIcon.jsx';
import { ProgressDots } from '../components/ProgressDots.jsx';
import { NavButtons } from '../components/NavButtons.jsx';

export function ProblemScreen({
  t,
  lang,
  isRtl,
  selectedProblem,
  error,
  onSelectProblem,
  onBack,
  onNext,
}) {
  return (
    <section className="flex flex-col flex-1 py-4">
      <ProgressDots currentStep={2} totalSteps={6} label={t.stepOf(2, 6)} />

      <div className="text-center mb-5">
        <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
          {t.step2Title}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium mt-1">
          {t.step2Hint}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        {PROBLEMS.map((problem, index) => {
          const isSelected = selectedProblem === problem.id;
          const isLastOdd = index === PROBLEMS.length - 1;
          const label = lang === 'ur' ? problem.labelUr : problem.labelEn;

          return (
            <button
              key={problem.id}
              id={`problem-card-${problem.id}`}
              type="button"
              onClick={() => onSelectProblem(problem.id)}
              aria-pressed={isSelected}
              className={`tap-target relative rounded-3xl border-[3px] px-3 py-5 min-h-[144px] flex flex-col items-center justify-center gap-3 text-center transition-all ${
                isLastOdd ? 'col-span-2 min-h-[116px] flex-row gap-4 px-6' : ''
              } ${
                isSelected
                  ? 'bg-[#0369A1] border-[#0369A1] text-white shadow-sm'
                  : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0369A1]'
              }`}
            >
              {isSelected ? (
                <span
                  className="absolute top-2.5 end-2.5 w-7 h-7 rounded-full bg-white text-[#0369A1] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Check className="w-5 h-5" strokeWidth={3} />
                </span>
              ) : null}

              <span
                className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-[#075985] text-white'
                    : 'bg-[#E0F2FE] text-[#0369A1]'
                }`}
              >
                <ProblemIcon type={problem.id} className="w-10 h-10" strokeWidth={2.2} />
              </span>

              <span className="text-[20px] font-extrabold leading-tight">
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-4 p-4 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-bold flex items-center gap-2.5"
        >
          <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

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
