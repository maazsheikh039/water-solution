import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  MapPin,
  RotateCcw,
  Search,
  ThumbsDown,
  ThumbsUp,
  Users,
} from 'lucide-react';
import { getProblemLabel } from '../i18n/strings.js';
import { ProblemIcon } from '../components/ProblemIcon.jsx';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { trackComplaint, submitSolvedFeedback } from '../utils/api.js';
import { formatTimestamp } from '../utils/formatTime.js';

function toAscii(v) {
  const map = {
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
    '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  };
  return String(v ?? '').replace(/[۰-۹٠-٩]/g, (c) => map[c] ?? c);
}

export function CheckComplaintScreen({ t, lang, isRtl, onBack }) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState(null);

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const handleSearch = async (e) => {
    e?.preventDefault();
    const clean = toAscii(code).replace(/\D/g, '').slice(0, 4);
    if (!/^\d{4}$/.test(clean)) {
      setError(t.trackInvalidCode);
      setComplaint(null);
      return;
    }

    setLoading(true);
    setError('');
    setFeedbackNotice(null);
    try {
      const data = await trackComplaint(clean);
      setComplaint(data);
      setCode(clean);
    } catch (err) {
      setComplaint(null);
      if (err?.status === 404) {
        setError(t.trackNotFound);
      } else if (err?.status === 400) {
        setError(t.trackInvalidCode);
      } else {
        setError(t.trackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = async (solved) => {
    if (!complaint || feedbackLoading) return;
    setFeedbackLoading(true);
    setFeedbackNotice(null);
    try {
      const updated = await submitSolvedFeedback(complaint.complaintCode, solved);
      setComplaint(updated);
      setFeedbackNotice({
        type: solved ? 'success' : 'reopened',
        text: solved ? t.trackSolvedConfirmed : t.trackReopenedNotice,
      });
    } catch (err) {
      setFeedbackNotice({
        type: 'error',
        text:
          err?.status === 409
            ? t.trackReopenConflict(err.existingComplaintCode)
            : t.trackFeedbackError,
      });
    } finally {
      setFeedbackLoading(false);
    }
  };

  const statusLabel = (s) => {
    if (s === 'Completed') return t.statusCompleted;
    if (s === 'In Progress') return t.statusInProgress;
    return t.statusPending;
  };

  const areaName = complaint
    ? lang === 'ur'
      ? complaint.areaNameUr
      : complaint.areaNameEn
    : '';

  return (
    <section className="flex flex-col flex-1 py-4 gap-5">
      <div className="text-center">
        <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
          {t.trackTitle}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium mt-1">
          {t.trackHint}
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col gap-3">
        <label htmlFor="track-code-input" className="sr-only">
          {t.trackTitle}
        </label>
        <input
          id="track-code-input"
          type="text"
          inputMode="numeric"
          maxLength={4}
          value={code}
          onChange={(e) => {
            const next = toAscii(e.target.value).replace(/\D/g, '').slice(0, 4);
            setCode(next);
            setError('');
          }}
          placeholder={t.trackPlaceholder}
          className="font-num tap-target w-full min-h-[68px] px-4 py-3 rounded-2xl bg-white border-[3px] border-[#BAE6FD] text-[#0F172A] text-[34px] font-extrabold text-center tracking-[0.28em] placeholder:text-[#94A3B8] focus:border-[#0369A1] focus:outline-none"
        />

        <button
          id="track-search-btn"
          type="submit"
          disabled={loading}
          className="tap-target w-full px-6 rounded-2xl bg-[#0369A1] text-white font-extrabold flex items-center justify-center gap-2 hover:bg-[#075985] disabled:opacity-60 transition-colors"
        >
          {loading ? (
            <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="w-6 h-6" strokeWidth={2.4} aria-hidden="true" />
          )}
          <span>{loading ? t.trackSearching : t.trackSearchBtn}</span>
        </button>
      </form>

      {error ? (
        <div
          id="track-error"
          role="alert"
          className="p-4 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-bold flex items-center gap-2.5"
        >
          <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {complaint ? (
        <div id="track-result-card" className="flex flex-col gap-4">
          <div className="p-5 rounded-3xl bg-white border-[3px] border-[#BAE6FD] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-num text-[32px] font-extrabold tracking-[0.14em] text-[#0369A1]">
                #{complaint.complaintCode}
              </span>
              <StatusBadge status={complaint.status} t={t} />
            </div>

            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
                <ProblemIcon type={complaint.problemType} className="w-7 h-7" />
              </span>
              <span className="text-[21px] font-extrabold text-[#0F172A]">
                {getProblemLabel(complaint.problemType, lang)}
              </span>
            </div>

            <div className="flex items-start gap-2.5 text-[#334155] font-semibold">
              <MapPin className="w-5 h-5 text-[#0369A1] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="text-[19px] text-[#0F172A] font-bold">
                  {areaName} — {t.streetShort(complaint.streetNumber)}
                </p>
                <p className="text-[18px] text-[#475569] flex items-center gap-1.5 mt-0.5">
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.trackPrivacyNote}</span>
                </p>
              </div>
            </div>

            {complaint.teamName ? (
              <div className="p-3 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] flex items-center gap-2.5 text-[#0F172A] font-bold">
                <Users className="w-5 h-5 text-[#0369A1] shrink-0" aria-hidden="true" />
                <span>
                  {t.trackTeamLabel}: {complaint.teamName}
                </span>
              </div>
            ) : null}

            {/* Timeline */}
            {complaint.statusHistory?.length > 0 ? (
              <div className="pt-2 border-t border-[#E0F2FE]">
                <h2 className="text-[18px] font-extrabold text-[#0F172A] mb-2.5 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#0369A1]" aria-hidden="true" />
                  <span>{t.trackTimelineTitle}</span>
                </h2>
                <ol className="flex flex-col gap-2.5">
                  {complaint.statusHistory.map((item, idx) => (
                    <li
                      key={`${item.status}-${item.at}-${idx}`}
                      className="flex flex-col bg-[#F0F9FF] rounded-2xl px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-extrabold text-[18px] text-[#0F172A]">
                          {statusLabel(item.status)}
                          {item.teamName ? ` — ${item.teamName}` : ''}
                        </span>
                        <span className="text-[18px] font-medium text-[#334155]">
                          {formatTimestamp(item.at, lang)}
                        </span>
                      </div>
                      {item.note ? (
                        <span className="text-[18px] text-[#334155] mt-0.5">
                          {item.note}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>

          {/* Solved Yes/No feedback when Completed */}
          {complaint.canConfirmSolved ? (
            <div
              id="track-solved-card"
              className="p-5 rounded-3xl bg-white border-[3px] border-[#0369A1] flex flex-col gap-3.5 text-center"
            >
              <h2 className="text-[22px] font-extrabold text-[#0F172A]">
                {t.trackSolvedQuestion}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  id="track-solved-yes-btn"
                  type="button"
                  disabled={feedbackLoading}
                  onClick={() => handleFeedback(true)}
                  className="tap-target px-3 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] text-[#166534] font-extrabold flex items-center justify-center gap-2 hover:bg-[#BBF7D0] disabled:opacity-60"
                >
                  <ThumbsUp className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.trackSolvedYes}</span>
                </button>
                <button
                  id="track-solved-no-btn"
                  type="button"
                  disabled={feedbackLoading}
                  onClick={() => handleFeedback(false)}
                  className="tap-target px-3 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-extrabold flex items-center justify-center gap-2 hover:bg-[#FECACA] disabled:opacity-60"
                >
                  <ThumbsDown className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.trackSolvedNo}</span>
                </button>
              </div>
            </div>
          ) : null}

          {feedbackNotice ? (
            <div
              id="track-feedback-notice"
              role="status"
              className={`p-4 rounded-2xl border-2 font-bold flex items-center gap-2.5 ${
                feedbackNotice.type === 'success'
                  ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
                  : feedbackNotice.type === 'reopened'
                    ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                    : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
              }`}
            >
              {feedbackNotice.type === 'success' ? (
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              ) : feedbackNotice.type === 'reopened' ? (
                <RotateCcw className="w-6 h-6 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
              )}
              <span>{feedbackNotice.text}</span>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="pt-4 mt-auto">
        <button
          id="track-back-btn"
          type="button"
          onClick={onBack}
          className="tap-target w-full px-5 rounded-2xl border-2 border-[#0369A1] bg-white text-[#0369A1] font-bold flex items-center justify-center gap-2 hover:bg-[#E0F2FE]"
        >
          <BackIcon className="w-6 h-6 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <span>{t.back}</span>
        </button>
      </div>
    </section>
  );
}
