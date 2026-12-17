// Web Speech API wrapper for French (fr-FR) pronunciation

let currentUtterance: SpeechSynthesisUtterance | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  currentUtterance = null;
}

export function speakFrench(
  text: string,
  options?: {
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  if (!isSpeechSupported()) {
    options?.onError?.();
    return false;
  }

  window.speechSynthesis.cancel();
  const cleanText = text.replace(/_{2,}/g, ' ').trim();
  if (!cleanText) {
    options?.onEnd?.();
    return false;
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'fr-FR';
  utterance.rate = options?.rate ?? 0.95;

  const voices = window.speechSynthesis.getVoices();
  const frenchVoice =
    voices.find((v) => v.lang.toLowerCase() === 'fr-fr') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
  if (frenchVoice) {
    utterance.voice = frenchVoice;
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };
  utterance.onerror = () => {
    currentUtterance = null;
    options?.onError?.();
  };

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
  return true;
}

export function getActiveUtterance(): SpeechSynthesisUtterance | null {
  return currentUtterance;
}
