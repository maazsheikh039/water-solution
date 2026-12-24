import { Check, Languages } from 'lucide-react';
import { ProgressDots } from '../components/ProgressDots.jsx';
import { NavButtons } from '../components/NavButtons.jsx';

export function LanguageScreen({
  t,
  lang,
  isRtl,
  onSelectLang,
  onBack,
  onNext,
}) {
  const choices = [
    { id: 'ur', label: 'اردو', sub: 'Urdu' },
    { id: 'en', label: 'English', sub: 'انگلش' },
  ];

  return (
    <section className="flex flex-col flex-1 py-4">
      <ProgressDots currentStep={1} totalSteps={6} label={t.stepOf(1, 6)} />

      <div className="flex flex-col items-center text-center gap-2 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center">
          <Languages className="w-8 h-8" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
          {t.step1Title}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium">{t.step1Hint}</p>
      </div>

      <div className="flex flex-col gap-4">
        {choices.map((choice) => {
          const selected = lang === choice.id;
          return (
            <button
              key={choice.id}
              id={`lang-choice-${choice.id}`}
              type="button"
              onClick={() => onSelectLang(choice.id)}
              aria-pressed={selected}
              className={`tap-target w-full min-h-[104px] px-6 py-5 rounded-3xl border-[3px] flex items-center justify-between gap-4 transition-all ${
                selected
                  ? 'bg-[#0369A1] border-[#0369A1] text-white shadow-sm'
                  : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0369A1]'
              }`}
            >
              <div className="flex flex-col items-start text-start">
                <span className="text-[30px] font-extrabold leading-tight">
                  {choice.label}
                </span>
                <span
                  className={`text-[18px] font-semibold mt-0.5 ${
                    selected ? 'text-[#E0F2FE]' : 'text-[#334155]'
                  }`}
                >
                  {choice.sub}
                </span>
              </div>

              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 ${
                  selected
                    ? 'bg-white border-white text-[#0369A1]'
                    : 'border-[#BAE6FD] text-transparent'
                }`}
                aria-hidden="true"
              >
                <Check className="w-6 h-6" strokeWidth={3} />
              </span>
            </button>
          );
        })}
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
