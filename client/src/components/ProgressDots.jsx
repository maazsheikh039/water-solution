export function ProgressDots({ currentStep, totalSteps = 6, label }) {
  return (
    <div className="flex flex-col items-center gap-2 mb-5">
      <div
        className="flex items-center justify-center gap-2.5"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-label={label}
      >
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1;
          const isCurrent = stepNum === currentStep;
          const isDone = stepNum < currentStep;
          return (
            <span
              key={stepNum}
              className={`block rounded-full transition-all duration-200 ${
                isCurrent
                  ? 'w-9 h-3.5 bg-[#0369A1]'
                  : isDone
                    ? 'w-3.5 h-3.5 bg-[#0369A1]'
                    : 'w-3.5 h-3.5 bg-[#BAE6FD]'
              }`}
            />
          );
        })}
      </div>
      <span className="text-[18px] font-semibold text-[#334155]">{label}</span>
    </div>
  );
}
