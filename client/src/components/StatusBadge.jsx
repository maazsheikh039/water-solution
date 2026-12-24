import { Clock, Wrench, CheckCircle2 } from 'lucide-react';

export function StatusBadge({ status, t }) {
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DCFCE7] border-2 border-[#16A34A] text-[#166534] font-extrabold text-[18px] whitespace-nowrap">
        <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        <span>{t.statusCompleted}</span>
      </span>
    );
  }

  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#92400E] font-extrabold text-[18px] whitespace-nowrap">
        <Wrench className="w-5 h-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        <span>{t.statusInProgress}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-extrabold text-[18px] whitespace-nowrap">
      <Clock className="w-5 h-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      <span>{t.statusPending}</span>
    </span>
  );
}
