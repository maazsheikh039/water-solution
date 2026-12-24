import { FilePlus2, Search, Droplets } from 'lucide-react';

export function HomeScreen({ t, onReport, onCheck }) {
  return (
    <section className="flex flex-col flex-1 justify-center gap-6 py-6">
      <div className="flex flex-col items-center text-center gap-3 mb-2">
        <div className="w-20 h-20 rounded-3xl bg-[#0369A1] text-white flex items-center justify-center shadow-sm">
          <Droplets className="w-11 h-11" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <h1 className="text-[30px] font-extrabold text-[#0F172A] leading-tight">
          {t.homeTitle}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium max-w-xs">
          {t.homeSubtitle}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <button
          id="home-report-btn"
          type="button"
          onClick={onReport}
          className="tap-target w-full min-h-[120px] px-6 py-6 rounded-3xl bg-[#0369A1] text-white font-extrabold text-[24px] flex flex-col items-center justify-center gap-3 shadow-sm hover:bg-[#075985] active:scale-[0.99] transition-all"
        >
          <FilePlus2 className="w-12 h-12" strokeWidth={2.2} aria-hidden="true" />
          <span>{t.reportBtn}</span>
        </button>

        <button
          id="home-check-btn"
          type="button"
          onClick={onCheck}
          className="tap-target w-full min-h-[112px] px-6 py-5 rounded-3xl bg-white border-[3px] border-[#0369A1] text-[#0369A1] font-extrabold text-[22px] flex flex-col items-center justify-center gap-2.5 shadow-sm hover:bg-[#E0F2FE] active:scale-[0.99] transition-all"
        >
          <Search className="w-11 h-11" strokeWidth={2.4} aria-hidden="true" />
          <span>{t.checkBtn}</span>
        </button>
      </div>
    </section>
  );
}
