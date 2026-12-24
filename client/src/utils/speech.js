export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakText(text, lang, onEnd) {
  if (!isSpeechSupported() || !text) {
    return false;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const targetLang = lang === 'ur' ? 'ur-PK' : 'en-PK';
  utterance.lang = targetLang;
  utterance.rate = 0.92;
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices?.() || [];
  const exact = voices.find((v) =>
    v.lang.toLowerCase().startsWith(lang === 'ur' ? 'ur' : 'en-pk')
  );
  const fallback = voices.find((v) =>
    v.lang.toLowerCase().startsWith(lang === 'ur' ? 'ur' : 'en')
  );
  if (exact) {
    utterance.voice = exact;
  } else if (fallback) {
    utterance.voice = fallback;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
  return true;
}
