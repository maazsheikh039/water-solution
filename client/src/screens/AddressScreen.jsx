import { AlertCircle, Hash, Home, Loader2, MapPin, RotateCcw } from 'lucide-react';
import { ProgressDots } from '../components/ProgressDots.jsx';
import { NavButtons } from '../components/NavButtons.jsx';

export function AddressScreen({
  t,
  lang,
  isRtl,
  areas,
  areasLoading,
  areasError,
  onRetryAreas,
  areaId,
  streetNumber,
  galiNumber,
  houseNumber,
  error,
  onChange,
  onBack,
  onNext,
}) {
  const activeArea = areas.find((a) => a._id === areaId) || areas[0] || null;
  const streets = activeArea?.streets || [];

  return (
    <section className="flex flex-col flex-1 py-4">
      <ProgressDots currentStep={3} totalSteps={6} label={t.stepOf(3, 6)} />

      <div className="text-center mb-5">
        <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
          {t.step3Title}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium mt-1">
          {t.step3Hint}
        </p>
      </div>

      {areasLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-[#0369A1]">
          <Loader2 className="w-10 h-10 animate-spin" aria-hidden="true" />
          <span className="text-[19px] font-bold">{t.loadingAreas}</span>
        </div>
      ) : areasError ? (
        <div
          role="alert"
          className="p-5 rounded-3xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] flex flex-col items-center text-center gap-4"
        >
          <AlertCircle className="w-10 h-10" aria-hidden="true" />
          <p className="font-bold text-[19px]">{t.areaLoadError}</p>
          <button
            id="areas-retry-btn"
            type="button"
            onClick={onRetryAreas}
            className="tap-target px-6 rounded-2xl bg-[#0369A1] text-white font-bold flex items-center gap-2 hover:bg-[#075985]"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>{t.retry}</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {/* Area selector */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="address-area-select"
              className="flex items-center gap-2 font-extrabold text-[19px] text-[#0F172A]"
            >
              <MapPin className="w-6 h-6 text-[#0369A1]" aria-hidden="true" />
              <span>{t.areaLabel}</span>
            </label>
            <select
              id="address-area-select"
              value={activeArea?._id || ''}
              onChange={(e) =>
                onChange({ areaId: e.target.value, streetNumber: '' })
              }
              className="tap-target w-full px-4 py-3 rounded-2xl bg-white border-[3px] border-[#BAE6FD] text-[#0F172A] font-bold focus:border-[#0369A1] focus:outline-none"
            >
              {areas.map((a) => (
                <option key={a._id} value={a._id}>
                  {lang === 'ur' ? a.nameUr : a.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Street selector cards */}
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2 font-extrabold text-[19px] text-[#0F172A]">
              <Hash className="w-6 h-6 text-[#0369A1]" aria-hidden="true" />
              <span>{t.streetLabel}</span>
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {streets.map((street) => {
                const selected = streetNumber === street.number;
                return (
                  <button
                    key={street.number}
                    id={`street-btn-${street.number}`}
                    type="button"
                    onClick={() => onChange({ streetNumber: street.number })}
                    aria-pressed={selected}
                    className={`tap-target min-h-[72px] px-2 py-3 rounded-2xl border-[3px] font-extrabold text-[19px] flex items-center justify-center text-center transition-all ${
                      selected
                        ? 'bg-[#0369A1] border-[#0369A1] text-white shadow-sm'
                        : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0369A1]'
                    }`}
                  >
                    {lang === 'ur' ? street.labelUr : street.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gali & House inputs */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="address-gali-input"
                className="font-extrabold text-[19px] text-[#0F172A]"
              >
                {t.galiLabel}
              </label>
              <input
                id="address-gali-input"
                type="text"
                inputMode="text"
                autoComplete="off"
                value={galiNumber}
                maxLength={40}
                placeholder={t.galiPlaceholder}
                onChange={(e) => onChange({ galiNumber: e.target.value })}
                className="tap-target w-full px-4 py-3 rounded-2xl bg-white border-[3px] border-[#BAE6FD] text-[#0F172A] font-bold text-[20px] placeholder:text-[#64748B] placeholder:font-normal focus:border-[#0369A1] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="address-house-input"
                className="flex items-center gap-1.5 font-extrabold text-[19px] text-[#0F172A]"
              >
                <Home className="w-5 h-5 text-[#0369A1] shrink-0" aria-hidden="true" />
                <span>{t.houseLabel}</span>
              </label>
              <input
                id="address-house-input"
                type="text"
                inputMode="text"
                autoComplete="off"
                value={houseNumber}
                maxLength={40}
                placeholder={t.housePlaceholder}
                onChange={(e) => onChange({ houseNumber: e.target.value })}
                className="tap-target w-full px-4 py-3 rounded-2xl bg-white border-[3px] border-[#BAE6FD] text-[#0F172A] font-bold text-[20px] placeholder:text-[#64748B] placeholder:font-normal focus:border-[#0369A1] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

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
        nextDisabled={areasLoading || Boolean(areasError)}
        isRtl={isRtl}
      />
    </section>
  );
}
