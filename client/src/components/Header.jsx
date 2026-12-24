import { Droplets, Volume2, VolumeX } from 'lucide-react';

export function Header({
  t,
  lang,
  isSpeaking,
  onToggleLang,
  onListen,
  onGoHome,
}) {
  return (
    <header className="sticky top-0 z-20 bg-white border-b-2 border-[#BAE6FD]">
      <div className="max-w-md mx-auto px-3 py-2 flex items-center justify-between gap-2">
        <button
          id="header-logo-btn"
          type="button"
          onClick={onGoHome}
          className="tap-target flex items-center gap-2 rounded-xl pr-2 text-left text-[#0F172A] hover:bg-[#F0F9FF] active:bg-[#E0F2FE] transition-colors shrink-0"
          aria-label={t.appName}
        >
          <span className="w-10 h-10 rounded-xl bg-[#0369A1] text-white flex items-center justify-center shrink-0">
            <Droplets className="w-6 h-6" strokeWidth={2.4} aria-hidden="true" />
          </span>
          <span className="text-[19px] font-extrabold leading-tight tracking-tight whitespace-nowrap">
            {t.appName}
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="header-lang-toggle"
            type="button"
            onClick={onToggleLang}
            aria-label={t.langToggleAria}
            className="tap-target px-3 rounded-xl border-2 border-[#0369A1] bg-white text-[#0369A1] font-bold hover:bg-[#E0F2FE] active:bg-[#BAE6FD] transition-colors whitespace-nowrap"
          >
            {lang === 'en' ? 'اردو' : 'EN'}
          </button>

          <button
            id="header-listen-btn"
            type="button"
            onClick={onListen}
            aria-pressed={isSpeaking}
            className={`tap-target px-3 rounded-xl font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              isSpeaking
                ? 'bg-[#075985] text-white'
                : 'bg-[#0369A1] text-white hover:bg-[#075985]'
            }`}
          >
            {isSpeaking ? (
              <VolumeX className="w-5 h-5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
            ) : (
              <Volume2 className="w-5 h-5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
            )}
            <span>{isSpeaking ? t.stopListening : t.listen}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
