import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { PlaceholderView } from './components/PlaceholderView.jsx';
import { HomeScreen } from './screens/HomeScreen.jsx';
import { LanguageScreen } from './screens/LanguageScreen.jsx';
import { ProblemScreen } from './screens/ProblemScreen.jsx';
import { AddressScreen } from './screens/AddressScreen.jsx';
import { DetailsScreen } from './screens/DetailsScreen.jsx';
import { ConfirmScreen } from './screens/ConfirmScreen.jsx';
import { SuccessScreen } from './screens/SuccessScreen.jsx';
import { STRINGS, getProblemLabel } from './i18n/strings.js';
import { fetchAreas, submitComplaint } from './utils/api.js';
import { speakText, stopSpeaking } from './utils/speech.js';

const EMPTY_FORM = {
  problemType: '',
  areaId: '',
  streetNumber: '',
  galiNumber: '',
  houseNumber: '',
  details: '',
};

export default function App() {
  const [lang, setLang] = useState('en');
  // view: 'home' | 'wizard' | 'check' | 'admin'
  const [view, setView] = useState('home');
  // step: 1..6 (language, problem, address, details, confirm, success)
  const [step, setStep] = useState(1);

  const [form, setForm] = useState(EMPTY_FORM);
  const [areas, setAreas] = useState([]);
  const [areasLoading, setAreasLoading] = useState(false);
  const [areasError, setAreasError] = useState(false);

  const [stepError, setStepError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState('');

  const t = STRINGS[lang];
  const isRtl = lang === 'ur';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    setSpeechNotice('');
  }, [view, step, lang]);

  const loadAreas = useCallback(async () => {
    setAreasLoading(true);
    setAreasError(false);
    try {
      const list = await fetchAreas();
      setAreas(list);
      if (list.length > 0) {
        setForm((prev) => ({
          ...prev,
          areaId: prev.areaId || list[0]._id,
        }));
      }
    } catch {
      setAreasError(true);
    } finally {
      setAreasLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAreas();
  }, [loadAreas]);

  const activeArea = areas.find((a) => a._id === form.areaId) || areas[0] || null;

  const getCurrentSpeechText = () => {
    if (view === 'home') return t.speech.home;
    if (view === 'check') return t.speech.check;
    if (view === 'admin') return t.speech.admin;

    if (step === 1) return t.speech.language;
    if (step === 2) return t.speech.problem;
    if (step === 3) return t.speech.address;
    if (step === 4) return t.speech.details;
    if (step === 5) {
      const areaName = activeArea
        ? lang === 'ur'
          ? activeArea.nameUr
          : activeArea.nameEn
        : '';
      return t.speech.confirm(
        getProblemLabel(form.problemType, lang),
        areaName,
        form.streetNumber,
        form.galiNumber,
        form.houseNumber
      );
    }
    if (step === 6 && createdComplaint) {
      return t.speech.success(createdComplaint.complaintCode);
    }
    return '';
  };

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    setSpeechNotice('');
    const ok = speakText(getCurrentSpeechText(), lang, () => {
      setIsSpeaking(false);
    });
    if (ok) {
      setIsSpeaking(true);
    } else {
      setSpeechNotice(t.speechUnsupported);
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const resetToHome = () => {
    setStepError('');
    setSubmitError(null);
    setView('home');
    setStep(1);
  };

  const startNewReport = () => {
    setForm({
      ...EMPTY_FORM,
      areaId: areas[0]?._id || '',
    });
    setCreatedComplaint(null);
    setStepError('');
    setSubmitError(null);
    setStep(1);
    setView('wizard');
  };

  const updateForm = (patch) => {
    setStepError('');
    setSubmitError(null);
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleNextFromProblem = () => {
    if (!form.problemType) {
      setStepError(t.problemRequired);
      return;
    }
    setStepError('');
    setStep(3);
  };

  const handleNextFromAddress = () => {
    if (
      !activeArea?._id ||
      !form.streetNumber.trim() ||
      !form.galiNumber.trim() ||
      !form.houseNumber.trim()
    ) {
      setStepError(t.addressRequired);
      return;
    }
    setStepError('');
    setStep(4);
  };

  const handleSubmit = async () => {
    if (submitting || !activeArea?._id) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const complaint = await submitComplaint({
        language: lang,
        problemType: form.problemType,
        areaId: activeArea._id,
        streetNumber: form.streetNumber.trim(),
        galiNumber: form.galiNumber.trim(),
        houseNumber: form.houseNumber.trim(),
        details: form.details.trim(),
      });
      setCreatedComplaint(complaint);
      setStep(6);
    } catch (err) {
      if (err?.status === 409 && err?.code === 'DUPLICATE_OPEN_COMPLAINT') {
        setSubmitError({
          title: t.duplicateTitle,
          message: t.duplicateBody(err.existingComplaintCode),
        });
      } else {
        setSubmitError({
          title: '',
          message: t.submitError,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F0F9FF] text-[#0F172A]">
      <Header
        t={t}
        lang={lang}
        isSpeaking={isSpeaking}
        onToggleLang={handleToggleLang}
        onListen={handleListen}
        onGoHome={resetToHome}
      />

      <main className="flex-1 flex flex-col w-full max-w-md mx-auto px-4 py-3">
        {speechNotice ? (
          <div
            role="status"
            className="mb-3 px-4 py-2.5 rounded-2xl bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E] font-semibold text-[18px] text-center"
          >
            {speechNotice}
          </div>
        ) : null}

        {view === 'home' ? (
          <HomeScreen
            t={t}
            onReport={startNewReport}
            onCheck={() => setView('check')}
          />
        ) : null}

        {view === 'check' ? (
          <PlaceholderView
            title={t.checkPlaceholderTitle}
            body={t.checkPlaceholderBody}
            backLabel={t.back}
            onBack={resetToHome}
            isRtl={isRtl}
          />
        ) : null}

        {view === 'admin' ? (
          <PlaceholderView
            title={t.adminPlaceholderTitle}
            body={t.adminPlaceholderBody}
            backLabel={t.back}
            onBack={resetToHome}
            isRtl={isRtl}
          />
        ) : null}

        {view === 'wizard' && step === 1 ? (
          <LanguageScreen
            t={t}
            lang={lang}
            isRtl={isRtl}
            onSelectLang={setLang}
            onBack={resetToHome}
            onNext={() => setStep(2)}
          />
        ) : null}

        {view === 'wizard' && step === 2 ? (
          <ProblemScreen
            t={t}
            lang={lang}
            isRtl={isRtl}
            selectedProblem={form.problemType}
            error={stepError}
            onSelectProblem={(problemType) => updateForm({ problemType })}
            onBack={() => {
              setStepError('');
              setStep(1);
            }}
            onNext={handleNextFromProblem}
          />
        ) : null}

        {view === 'wizard' && step === 3 ? (
          <AddressScreen
            t={t}
            lang={lang}
            isRtl={isRtl}
            areas={areas}
            areasLoading={areasLoading}
            areasError={areasError}
            onRetryAreas={loadAreas}
            areaId={activeArea?._id || ''}
            streetNumber={form.streetNumber}
            galiNumber={form.galiNumber}
            houseNumber={form.houseNumber}
            error={stepError}
            onChange={updateForm}
            onBack={() => {
              setStepError('');
              setStep(2);
            }}
            onNext={handleNextFromAddress}
          />
        ) : null}

        {view === 'wizard' && step === 4 ? (
          <DetailsScreen
            t={t}
            isRtl={isRtl}
            details={form.details}
            onChangeDetails={(details) => updateForm({ details })}
            onBack={() => setStep(3)}
            onNext={() => setStep(5)}
          />
        ) : null}

        {view === 'wizard' && step === 5 ? (
          <ConfirmScreen
            t={t}
            lang={lang}
            isRtl={isRtl}
            problemType={form.problemType}
            area={activeArea}
            streetNumber={form.streetNumber}
            galiNumber={form.galiNumber}
            houseNumber={form.houseNumber}
            details={form.details}
            submitting={submitting}
            submitError={submitError}
            onEditStep={(target) => {
              setSubmitError(null);
              setStep(target);
            }}
            onBack={() => {
              setSubmitError(null);
              setStep(4);
            }}
            onSubmit={handleSubmit}
          />
        ) : null}

        {view === 'wizard' && step === 6 && createdComplaint ? (
          <SuccessScreen
            t={t}
            complaint={createdComplaint}
            onListen={handleListen}
            onReportAnother={startNewReport}
            onGoHome={resetToHome}
          />
        ) : null}
      </main>

      <Footer t={t} onAdminClick={() => setView('admin')} />
    </div>
  );
}
