import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Droplet,
  DropletOff,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { fetchPublicStreets, submitWaterReport } from '../utils/api.js';

const BOX_STYLES = {
  green: 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]',
  yellow: 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]',
  red: 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]',
};

export function StreetStatusScreen({ t, lang, isRtl, onBack }) {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [selectedStreet, setSelectedStreet] = useState('1');

  const [galiNumber, setGaliNumber] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [saving, setSaving] = useState(false);
  const [reportNotice, setReportNotice] = useState(null);

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const loadStreets = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const data = await fetchPublicStreets();
      setAreas(data);
      const firstStreet = data[0]?.streets?.[0]?.number;
      if (firstStreet) {
        setSelectedStreet((prev) =>
          data[0].streets.some((s) => s.number === prev) ? prev : firstStreet
        );
      }
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStreets();
  }, [loadStreets]);

  const activeArea = areas[0] || null;
  const activeStreet =
    activeArea?.streets?.find((s) => s.number === selectedStreet) ||
    activeArea?.streets?.[0] ||
    null;

  const handleWaterReport = async (hasWater) => {
    if (!activeArea || !activeStreet || saving) return;
    if (!galiNumber.trim() || !houseNumber.trim()) {
      setReportNotice({ type: 'error', text: t.addressRequired });
      return;
    }

    setSaving(true);
    setReportNotice(null);
    try {
      const res = await submitWaterReport({
        areaId: activeArea._id,
        streetNumber: activeStreet.number,
        galiNumber: galiNumber.trim(),
        houseNumber: houseNumber.trim(),
        hasWater,
      });

      if (res.street) {
        setAreas((prev) =>
          prev.map((a) =>
            a._id !== activeArea._id
              ? a
              : {
                  ...a,
                  streets: a.streets.map((s) =>
                    s.number === res.street.number ? res.street : s
                  ),
                }
          )
        );
      }

      setReportNotice({
        type: hasWater ? 'success' : 'warning',
        text: t.waterReportSaved(hasWater),
      });
    } catch {
      setReportNotice({ type: 'error', text: t.waterReportError });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="flex flex-col flex-1 py-4 gap-5">
      <div className="text-center">
        <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-snug">
          {t.streetTitle}
        </h1>
        <p className="text-[18px] text-[#334155] font-medium mt-1">
          {t.streetHint}
        </p>
      </div>

      {/* Color legend (green/yellow/red strictly for status) */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-[18px] font-semibold">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] border border-[#16A34A] text-[#166534]">
          <span className="w-3 h-3 rounded-full bg-[#16A34A]" />
          {t.legendWater}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E]">
          <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
          {t.legendProgress}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEE2E2] border border-[#DC2626] text-[#991B1B]">
          <span className="w-3 h-3 rounded-full bg-[#DC2626]" />
          {t.legendNoWater}
        </span>
      </div>

      {loading ? (
        <div className="flex flex-col items-center py-10 gap-3 text-[#0369A1]">
          <Loader2 className="w-9 h-9 animate-spin" aria-hidden="true" />
          <span className="font-bold">{t.loadingAreas}</span>
        </div>
      ) : loadError ? (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-bold flex flex-col items-center gap-3 text-center"
        >
          <span>{t.areaLoadError}</span>
          <button
            type="button"
            onClick={loadStreets}
            className="tap-target px-5 rounded-2xl bg-[#0369A1] text-white font-bold flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>{t.retry}</span>
          </button>
        </div>
      ) : activeArea && activeStreet ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <span className="font-extrabold text-[19px] text-[#0F172A]">
              {lang === 'ur' ? activeArea.nameUr : activeArea.nameEn}
            </span>
            <button
              type="button"
              onClick={loadStreets}
              className="tap-target px-3 rounded-xl border-2 border-[#0369A1] text-[#0369A1] font-bold flex items-center gap-1.5 hover:bg-[#E0F2FE] shrink-0"
            >
              <RotateCcw className="w-5 h-5" aria-hidden="true" />
              <span>{t.refresh}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {activeArea.streets.map((s) => {
              const selected = s.number === activeStreet.number;
              return (
                <button
                  key={s.number}
                  id={`public-street-tab-${s.number}`}
                  type="button"
                  onClick={() => {
                    setSelectedStreet(s.number);
                    setReportNotice(null);
                  }}
                  aria-pressed={selected}
                  className={`tap-target px-2 rounded-2xl border-[3px] font-extrabold text-[18px] transition-colors ${
                    selected
                      ? 'bg-[#0369A1] border-[#0369A1] text-white'
                      : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0369A1]'
                  }`}
                >
                  {lang === 'ur' ? s.labelUr : s.labelEn}
                </button>
              );
            })}
          </div>

          {/* Possible local line issue warning */}
          {activeStreet.summary.possibleLocalLineIssue ? (
            <div
              id="public-line-issue-alert"
              role="alert"
              className="p-4 rounded-2xl bg-[#FEF3C7] border-[3px] border-[#F59E0B] text-[#92400E] flex items-start gap-3"
            >
              <AlertTriangle className="w-7 h-7 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[20px] font-extrabold leading-tight">
                  {t.lineIssueTitle}
                </p>
                <p className="text-[18px] font-semibold mt-0.5">
                  {t.lineIssueBody(
                    activeStreet.summary.withWater,
                    activeStreet.summary.withoutWater
                  )}
                </p>
              </div>
            </div>
          ) : null}

          {/* Anonymous colored house boxes */}
          <div className="p-4 rounded-3xl bg-white border-2 border-[#BAE6FD] flex flex-col gap-3">
            <p className="text-[18px] font-bold text-[#334155] text-center">
              {t.streetCounts(
                activeStreet.summary.totalReported,
                activeStreet.summary.greenCount,
                activeStreet.summary.yellowCount,
                activeStreet.summary.redCount
              )}
            </p>

            {activeStreet.houses.length === 0 ? (
              <p className="text-[18px] text-[#475569] text-center py-4 font-medium">
                {t.streetNoReports}
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2.5">
                {activeStreet.houses.map((house) => (
                  <div
                    key={house.boxId}
                    className={`min-h-[60px] rounded-2xl border-2 font-extrabold text-[18px] flex items-center justify-center ${
                      BOX_STYLES[house.color] || BOX_STYLES.green
                    }`}
                  >
                    {house.boxId}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Report "Water available" / "No water" */}
          <div className="p-4 rounded-3xl bg-white border-[3px] border-[#BAE6FD] flex flex-col gap-3.5">
            <div>
              <h2 className="text-[21px] font-extrabold text-[#0F172A]">
                {t.reportWaterTitle}
              </h2>
              <p className="text-[18px] text-[#334155]">{t.reportWaterHint}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="water-gali-input"
                  className="font-bold text-[18px] text-[#0F172A]"
                >
                  {t.galiLabel}
                </label>
                <input
                  id="water-gali-input"
                  type="text"
                  maxLength={40}
                  value={galiNumber}
                  onChange={(e) => {
                    setGaliNumber(e.target.value);
                    setReportNotice(null);
                  }}
                  placeholder={t.galiPlaceholder}
                  className="tap-target w-full px-3 rounded-2xl bg-[#F0F9FF] border-2 border-[#BAE6FD] font-bold text-[#0F172A] focus:border-[#0369A1] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="water-house-input"
                  className="font-bold text-[18px] text-[#0F172A]"
                >
                  {t.houseLabel}
                </label>
                <input
                  id="water-house-input"
                  type="text"
                  maxLength={40}
                  value={houseNumber}
                  onChange={(e) => {
                    setHouseNumber(e.target.value);
                    setReportNotice(null);
                  }}
                  placeholder={t.housePlaceholder}
                  className="tap-target w-full px-3 rounded-2xl bg-[#F0F9FF] border-2 border-[#BAE6FD] font-bold text-[#0F172A] focus:border-[#0369A1] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                id="water-available-btn"
                type="button"
                disabled={saving}
                onClick={() => handleWaterReport(true)}
                className="tap-target px-3 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] text-[#166534] font-extrabold flex items-center justify-center gap-1.5 hover:bg-[#BBF7D0] disabled:opacity-60"
              >
                <Droplet className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.waterAvailableBtn}</span>
              </button>

              <button
                id="water-unavailable-btn"
                type="button"
                disabled={saving}
                onClick={() => handleWaterReport(false)}
                className="tap-target px-3 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-extrabold flex items-center justify-center gap-1.5 hover:bg-[#FECACA] disabled:opacity-60"
              >
                <DropletOff className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.noWaterBtn}</span>
              </button>
            </div>

            {reportNotice ? (
              <div
                id="water-report-notice"
                role="status"
                className={`p-3.5 rounded-2xl border-2 font-bold flex items-center gap-2 ${
                  reportNotice.type === 'success'
                    ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]'
                    : reportNotice.type === 'warning'
                      ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                      : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
                }`}
              >
                {reportNotice.type === 'success' ? (
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
                )}
                <span>{reportNotice.text}</span>
              </div>
            ) : null}
          </div>
        </>
      ) : null}

      <div className="pt-2 mt-auto">
        <button
          id="street-back-btn"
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
