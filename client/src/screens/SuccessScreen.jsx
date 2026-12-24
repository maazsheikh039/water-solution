import { CheckCircle2, Clock, Home, FilePlus2, Volume2 } from 'lucide-react';
import { ProgressDots } from '../components/ProgressDots.jsx';

export function SuccessScreen({
  t,
  complaint,
  onListen,
  onReportAnother,
  onGoHome,
}) {
  return (
    <section className="flex flex-col flex-1 py-4 text-center">
      <ProgressDots currentStep={6} totalSteps={6} label={t.stepOf(6, 6)} />

      <div className="flex flex-col items-center gap-4 my-auto">
        <div className="w-24 h-24 rounded-full bg-[#DCFCE7] border-[3px] border-[#16A34A] text-[#166534] flex items-center justify-center">
          <CheckCircle2 className="w-14 h-14" strokeWidth={2.4} aria-hidden="true" />
        </div>

        <h1 className="text-[32px] font-extrabold text-[#0F172A] leading-tight">
          {t.step6Title}
        </h1>

        <div className="w-full p-6 rounded-3xl bg-white border-[3px] border-[#0369A1] flex flex-col items-center gap-3 shadow-sm">
          <span className="text-[19px] font-bold text-[#334155]">
            {t.step6CodeLabel}
          </span>
          <div
            id="success-complaint-code"
            className="font-num text-[58px] font-extrabold tracking-[0.18em] text-[#0369A1] leading-none py-1 ps-[0.18em]"
          >
            {complaint.complaintCode}
          </div>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#92400E] font-extrabold text-[19px]">
            <Clock className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
            <span>{t.statusPending}</span>
          </span>
        </div>

        <p className="text-[19px] font-semibold text-[#334155] max-w-xs leading-snug">
          {t.step6Hint}
        </p>

        <button
          id="success-listen-btn"
          type="button"
          onClick={onListen}
          className="tap-target px-6 rounded-2xl border-2 border-[#0369A1] bg-white text-[#0369A1] font-bold flex items-center gap-2 hover:bg-[#E0F2FE]"
        >
          <Volume2 className="w-6 h-6" strokeWidth={2.4} aria-hidden="true" />
          <span>{t.listenCodeHint}</span>
        </button>
      </div>

      <div className="flex flex-col gap-3 pt-6 mt-auto">
        <button
          id="success-report-another-btn"
          type="button"
          onClick={onReportAnother}
          className="tap-target w-full px-6 rounded-2xl bg-[#0369A1] text-white font-extrabold flex items-center justify-center gap-2 hover:bg-[#075985] transition-colors"
        >
          <FilePlus2 className="w-6 h-6" strokeWidth={2.4} aria-hidden="true" />
          <span>{t.reportAnother}</span>
        </button>

        <button
          id="success-home-btn"
          type="button"
          onClick={onGoHome}
          className="tap-target w-full px-6 rounded-2xl border-2 border-[#0369A1] bg-white text-[#0369A1] font-extrabold flex items-center justify-center gap-2 hover:bg-[#E0F2FE] transition-colors"
        >
          <Home className="w-6 h-6" strokeWidth={2.4} aria-hidden="true" />
          <span>{t.home}</span>
        </button>
      </div>
    </section>
  );
}
