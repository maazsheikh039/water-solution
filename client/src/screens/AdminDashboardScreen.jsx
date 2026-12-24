import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Home,
  Loader2,
  LogOut,
  Map,
  RefreshCw,
  Users,
  Wrench,
} from 'lucide-react';
import { getProblemLabel } from '../i18n/strings.js';
import { ProblemIcon } from '../components/ProblemIcon.jsx';
import { StatusBadge } from '../components/StatusBadge.jsx';
import {
  fetchAdminComplaints,
  fetchAdminStreets,
  updateAdminComplaintStatus,
} from '../utils/api.js';
import { formatTimestamp } from '../utils/formatTime.js';
import { playNewComplaintChime } from '../utils/sound.js';

const POLL_MS = 5000;

const BOX_STYLES = {
  green: 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]',
  yellow: 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]',
  red: 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]',
};

export function AdminDashboardScreen({ t, lang, token, onLogout }) {
  const [tab, setTab] = useState('complaints'); // 'complaints' | 'streets'
  const [complaints, setComplaints] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const [streetAreas, setStreetAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [newCountBanner, setNewCountBanner] = useState(0);
  const [highlightedIds, setHighlightedIds] = useState(() => new Set());

  const [teamInputs, setTeamInputs] = useState({});
  const [actionErrors, setActionErrors] = useState({});
  const [updatingId, setUpdatingId] = useState('');

  const knownIdsRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const loadComplaints = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoading(true);
      try {
        const data = await fetchAdminComplaints(token);
        const list = data.complaints || [];
        const currentIds = new Set(list.map((c) => String(c.id)));

        if (knownIdsRef.current !== null) {
          const freshIds = [];
          for (const id of currentIds) {
            if (!knownIdsRef.current.has(id)) {
              freshIds.push(id);
            }
          }
          if (freshIds.length > 0) {
            setNewCountBanner((prev) => prev + freshIds.length);
            setHighlightedIds((prev) => {
              const next = new Set(prev);
              freshIds.forEach((id) => next.add(id));
              return next;
            });
            if (soundEnabledRef.current) {
              playNewComplaintChime();
            }
          }
        }

        knownIdsRef.current = currentIds;
        setComplaints(list);
        setSummary(
          data.summary || {
            total: list.length,
            pending: list.filter((c) => c.status === 'Pending').length,
            inProgress: list.filter((c) => c.status === 'In Progress').length,
            completed: list.filter((c) => c.status === 'Completed').length,
          }
        );
        setLastUpdated(data.serverTime || new Date().toISOString());
        setError('');
      } catch (err) {
        if (err?.status === 401) {
          onLogout();
          return;
        }
        if (!silent) setError(t.adminLoadError);
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [token, onLogout, t.adminLoadError]
  );

  const loadStreets = useCallback(async () => {
    try {
      const data = await fetchAdminStreets(token);
      setStreetAreas(data.areas || []);
    } catch (err) {
      if (err?.status === 401) {
        onLogout();
      }
    }
  }, [token, onLogout]);

  // Initial load + 5-second auto-refresh
  useEffect(() => {
    loadComplaints({ silent: false });
    loadStreets();

    const timer = setInterval(() => {
      loadComplaints({ silent: true });
      loadStreets();
    }, POLL_MS);

    return () => clearInterval(timer);
  }, [loadComplaints, loadStreets]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Play a soft chime on user gesture so AudioContext unlocks in browsers.
        playNewComplaintChime();
      }
      return next;
    });
  };

  const handleStatusChange = async (complaint, nextStatus) => {
    const id = String(complaint.id);
    setActionErrors((prev) => ({ ...prev, [id]: '' }));

    const teamName = (teamInputs[id] || '').trim();
    if (nextStatus === 'In Progress' && !teamName) {
      setActionErrors((prev) => ({ ...prev, [id]: t.adminTeamRequired }));
      return;
    }

    setUpdatingId(id);
    try {
      const updated = await updateAdminComplaintStatus(token, id, {
        status: nextStatus,
        ...(nextStatus === 'In Progress' ? { teamName } : {}),
      });
      setComplaints((prev) =>
        prev.map((c) => (String(c.id) === id ? updated : c))
      );
      setHighlightedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      await Promise.all([loadComplaints({ silent: true }), loadStreets()]);
    } catch (err) {
      if (err?.status === 401) {
        onLogout();
        return;
      }
      setActionErrors((prev) => ({
        ...prev,
        [id]: err?.message || t.adminUpdateError,
      }));
    } finally {
      setUpdatingId('');
    }
  };

  const statusLabel = (s) => {
    if (s === 'Completed') return t.statusCompleted;
    if (s === 'In Progress') return t.statusInProgress;
    return t.statusPending;
  };

  return (
    <section className="flex flex-col flex-1 py-4 gap-4">
      {/* Top Admin bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-[26px] font-extrabold text-[#0F172A] leading-tight">
            {t.adminDashboardTitle}
          </h1>
          <p className="text-[18px] text-[#334155] font-medium">
            {t.adminAutoRefresh}
            {lastUpdated
              ? ` • ${t.adminUpdatedAt(formatTimestamp(lastUpdated, lang))}`
              : ''}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            id="admin-sound-toggle"
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundEnabled}
            className={`tap-target px-3.5 rounded-2xl border-2 font-bold flex items-center gap-1.5 whitespace-nowrap ${
              soundEnabled
                ? 'bg-[#0369A1] border-[#0369A1] text-white'
                : 'bg-white border-[#BAE6FD] text-[#334155]'
            }`}
          >
            {soundEnabled ? (
              <Bell className="w-5 h-5 shrink-0" aria-hidden="true" />
            ) : (
              <BellOff className="w-5 h-5 shrink-0" aria-hidden="true" />
            )}
            <span>{soundEnabled ? t.adminSoundOn : t.adminSoundOff}</span>
          </button>

          <button
            id="admin-refresh-btn"
            type="button"
            onClick={() => {
              loadComplaints({ silent: true });
              loadStreets();
            }}
            className="tap-target px-3.5 rounded-2xl border-2 border-[#0369A1] bg-white text-[#0369A1] font-bold flex items-center gap-1.5 hover:bg-[#E0F2FE]"
          >
            <RefreshCw className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.refresh}</span>
          </button>

          <button
            id="admin-logout-btn"
            type="button"
            onClick={onLogout}
            className="tap-target px-3.5 rounded-2xl border-2 border-[#BAE6FD] bg-white text-[#0F172A] font-bold flex items-center gap-1.5 hover:border-[#0369A1]"
          >
            <LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.adminLogout}</span>
          </button>
        </div>
      </div>

      {/* New complaint banner */}
      {newCountBanner > 0 ? (
        <div
          id="admin-new-complaint-banner"
          role="alert"
          className="p-4 rounded-2xl bg-[#FEF3C7] border-[3px] border-[#F59E0B] text-[#92400E] flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 font-extrabold text-[19px]">
            <Bell className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{t.adminNewAlert(newCountBanner)}</span>
          </div>
          <button
            type="button"
            onClick={() => setNewCountBanner(0)}
            className="tap-target px-4 rounded-xl bg-[#92400E] text-white font-bold shrink-0"
          >
            {t.adminDismiss}
          </button>
        </div>
      ) : null}

      {/* Summary counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-2xl bg-white border-2 border-[#BAE6FD] text-center">
          <div className="text-[18px] font-bold text-[#334155]">{t.adminTotal}</div>
          <div className="font-num text-[28px] font-extrabold text-[#0F172A]">
            {summary.total}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-center">
          <div className="text-[18px] font-bold text-[#991B1B]">
            {t.statusPending}
          </div>
          <div className="font-num text-[28px] font-extrabold text-[#991B1B]">
            {summary.pending}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-center">
          <div className="text-[18px] font-bold text-[#92400E]">
            {t.statusInProgress}
          </div>
          <div className="font-num text-[28px] font-extrabold text-[#92400E]">
            {summary.inProgress}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] text-center">
          <div className="text-[18px] font-bold text-[#166534]">
            {t.statusCompleted}
          </div>
          <div className="font-num text-[28px] font-extrabold text-[#166534]">
            {summary.completed}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-3">
        <button
          id="admin-tab-complaints"
          type="button"
          onClick={() => setTab('complaints')}
          className={`tap-target rounded-2xl border-[3px] font-extrabold flex items-center justify-center gap-2 ${
            tab === 'complaints'
              ? 'bg-[#0369A1] border-[#0369A1] text-white'
              : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0369A1]'
          }`}
        >
          <Clock className="w-5 h-5" aria-hidden="true" />
          <span>{t.adminTabComplaints}</span>
        </button>

        <button
          id="admin-tab-streets"
          type="button"
          onClick={() => setTab('streets')}
          className={`tap-target rounded-2xl border-[3px] font-extrabold flex items-center justify-center gap-2 ${
            tab === 'streets'
              ? 'bg-[#0369A1] border-[#0369A1] text-white'
              : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0369A1]'
          }`}
        >
          <Map className="w-5 h-5" aria-hidden="true" />
          <span>{t.adminTabStreets}</span>
        </button>
      </div>

      {error ? (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-bold flex items-center gap-2.5"
        >
          <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {loading ? (
        <div className="flex flex-col items-center py-12 gap-3 text-[#0369A1]">
          <Loader2 className="w-10 h-10 animate-spin" aria-hidden="true" />
        </div>
      ) : tab === 'complaints' ? (
        complaints.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white border-2 border-[#BAE6FD] text-center text-[#334155] font-bold text-[20px]">
            {t.adminEmpty}
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {complaints.map((c) => {
              const id = String(c.id);
              const isNew = highlightedIds.has(id);
              const isBusy = updatingId === id;
              const rowError = actionErrors[id];
              const areaName = lang === 'ur' ? c.areaNameUr : c.areaNameEn;

              return (
                <article
                  key={id}
                  id={`admin-complaint-${c.complaintCode}`}
                  className={`p-4 rounded-3xl bg-white flex flex-col gap-3 ${
                    isNew
                      ? 'border-[3px] border-[#F59E0B]'
                      : 'border-2 border-[#BAE6FD]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <span className="font-num text-[24px] font-extrabold text-[#0369A1]">
                        #{c.complaintCode}
                      </span>
                      <span className="text-[18px] font-semibold text-[#334155]">
                        {formatTimestamp(c.createdAt, lang)}
                      </span>
                    </div>
                    <StatusBadge status={c.status} t={t} />
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
                      <ProblemIcon type={c.problemType} className="w-7 h-7" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[20px] font-extrabold text-[#0F172A]">
                        {getProblemLabel(c.problemType, lang)}
                      </p>
                      <p className="text-[18px] font-bold text-[#0F172A] flex items-center gap-1.5 flex-wrap">
                        <Home className="w-4 h-4 text-[#0369A1] shrink-0" aria-hidden="true" />
                        <span>
                          {areaName} • {t.streetShort(c.streetNumber)} •{' '}
                          {t.adminHouseLabel(c.houseNumber, c.galiNumber)}
                        </span>
                      </p>
                      {c.details ? (
                        <p className="text-[18px] text-[#334155] mt-1 break-words">
                          {c.details}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {c.teamName ? (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] text-[#0F172A] font-bold w-fit">
                      <Users className="w-5 h-5 text-[#0369A1]" aria-hidden="true" />
                      <span>
                        {t.trackTeamLabel}: {c.teamName}
                      </span>
                    </div>
                  ) : null}

                  {/* Action controls by status */}
                  {c.status === 'Pending' ? (
                    <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-[#E0F2FE]">
                      <input
                        id={`admin-team-input-${c.complaintCode}`}
                        type="text"
                        maxLength={80}
                        value={teamInputs[id] || ''}
                        onChange={(e) => {
                          setTeamInputs((prev) => ({
                            ...prev,
                            [id]: e.target.value,
                          }));
                          setActionErrors((prev) => ({ ...prev, [id]: '' }));
                        }}
                        placeholder={t.adminTeamPlaceholder}
                        className="tap-target flex-1 px-4 rounded-2xl bg-[#F0F9FF] border-2 border-[#BAE6FD] font-bold text-[#0F172A] focus:border-[#0369A1] focus:outline-none"
                      />
                      <button
                        id={`admin-start-btn-${c.complaintCode}`}
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleStatusChange(c, 'In Progress')}
                        className="tap-target px-5 rounded-2xl bg-[#0369A1] text-white font-extrabold flex items-center justify-center gap-2 whitespace-nowrap hover:bg-[#075985] disabled:opacity-60"
                      >
                        {isBusy ? (
                          <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Wrench className="w-5 h-5" aria-hidden="true" />
                        )}
                        <span>{t.adminStartBtn}</span>
                      </button>
                    </div>
                  ) : null}

                  {c.status === 'In Progress' ? (
                    <div className="pt-2 border-t border-[#E0F2FE]">
                      <button
                        id={`admin-complete-btn-${c.complaintCode}`}
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleStatusChange(c, 'Completed')}
                        className="tap-target w-full sm:w-auto px-6 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] text-[#166534] font-extrabold flex items-center justify-center gap-2 hover:bg-[#BBF7D0] disabled:opacity-60"
                      >
                        {isBusy ? (
                          <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        )}
                        <span>{t.adminCompleteBtn}</span>
                      </button>
                    </div>
                  ) : null}

                  {c.status === 'Completed' ? (
                    <div className="pt-2 border-t border-[#E0F2FE] text-[18px] font-bold">
                      {c.citizenConfirmedSolved === true ? (
                        <span className="text-[#166534] flex items-center gap-1.5">
                          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{t.adminSolvedYes}</span>
                        </span>
                      ) : c.citizenConfirmedSolved === false ? (
                        <span className="text-[#991B1B]">{t.adminSolvedNo}</span>
                      ) : (
                        <span className="text-[#334155]">
                          {t.adminAwaitingCitizen}
                        </span>
                      )}
                    </div>
                  ) : null}

                  {rowError ? (
                    <p
                      role="alert"
                      className="text-[18px] font-bold text-[#991B1B] flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>{rowError}</span>
                    </p>
                  ) : null}

                  {/* Compact status history */}
                  {c.statusHistory?.length > 0 ? (
                    <details className="text-[18px] text-[#334155]">
                      <summary className="cursor-pointer font-bold text-[#0369A1] py-1">
                        {t.adminHistoryLabel} ({c.statusHistory.length})
                      </summary>
                      <ul className="mt-2 flex flex-col gap-1.5 ps-2">
                        {c.statusHistory.map((h, idx) => (
                          <li key={`${h.status}-${h.at}-${idx}`} className="text-[18px]">
                            <span className="font-bold text-[#0F172A]">
                              {statusLabel(h.status)}
                            </span>
                            {h.teamName ? ` (${h.teamName})` : ''} —{' '}
                            {formatTimestamp(h.at, lang)}
                            {h.note ? ` · ${h.note}` : ''}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </article>
              );
            })}
          </div>
        )
      ) : (
        /* Admin Street View WITH house numbers */
        <div className="flex flex-col gap-4">
          {streetAreas.map((area) => (
            <div key={area._id} className="flex flex-col gap-4">
              <h2 className="text-[22px] font-extrabold text-[#0F172A]">
                {lang === 'ur' ? area.nameUr : area.nameEn}
              </h2>

              {area.streets.map((street) => (
                <div
                  key={street.number}
                  id={`admin-street-card-${street.number}`}
                  className="p-4 rounded-3xl bg-white border-2 border-[#BAE6FD] flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="text-[20px] font-extrabold text-[#0F172A]">
                      {lang === 'ur' ? street.labelUr : street.labelEn}
                    </h3>
                    <span className="text-[18px] font-bold text-[#334155]">
                      {t.streetCounts(
                        street.summary.totalReported,
                        street.summary.greenCount,
                        street.summary.yellowCount,
                        street.summary.redCount
                      )}
                    </span>
                  </div>

                  {street.summary.possibleLocalLineIssue ? (
                    <div
                      id={`admin-line-issue-${street.number}`}
                      role="alert"
                      className="p-3.5 rounded-2xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#92400E] flex items-start gap-2.5"
                    >
                      <AlertTriangle
                        className="w-6 h-6 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-extrabold text-[19px]">
                          {t.lineIssueTitle}
                        </p>
                        <p className="font-semibold text-[18px]">
                          {t.lineIssueBody(
                            street.summary.withWater,
                            street.summary.withoutWater
                          )}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {street.houses.length === 0 ? (
                    <p className="text-[18px] text-[#475569] py-2 font-medium">
                      {t.streetNoReports}
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {street.houses.map((house) => (
                        <div
                          key={`${house.galiNumber}-${house.houseNumber}`}
                          className={`p-3 rounded-2xl border-2 flex flex-col gap-1 ${
                            BOX_STYLES[house.color] || BOX_STYLES.green
                          }`}
                        >
                          <span className="text-[19px] font-extrabold">
                            {t.adminHouseLabel(house.houseNumber, house.galiNumber)}
                          </span>
                          <span className="text-[18px] font-semibold">
                            {house.hasWater ? t.adminWaterYes : t.adminWaterNo}
                          </span>
                          {house.openProblems?.length > 0 ? (
                            <span className="text-[18px] font-bold">
                              {house.openProblems
                                .map((p) => getProblemLabel(p, lang))
                                .join(', ')}
                            </span>
                          ) : null}
                          {house.teamName ? (
                            <span className="text-[18px] font-semibold">
                              {house.teamName}
                            </span>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
