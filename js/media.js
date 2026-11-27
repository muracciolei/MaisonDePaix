// Sonidos generados con WebAudio (sin archivos externos) y voz francesa del navegador.

let audioContext = null;

function ctx() {
  if (!('AudioContext' in globalThis) && !('webkitAudioContext' in globalThis)) return null;
  if (!audioContext) {
    const Ctor = globalThis.AudioContext || globalThis.webkitAudioContext;
    audioContext = new Ctor();
  }
  if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
  return audioContext;
}

function tone(freq, start, duration, type = 'sine', volume = 0.09) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ac.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(volume, ac.currentTime + start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + duration + 0.02);
}

export function playSound(kind, enabled = true) {
  if (!enabled) return;
  try {
    if (kind === 'correct') {
      tone(587.33, 0, 0.14, 'sine');
      tone(783.99, 0.1, 0.16, 'sine');
    } else if (kind === 'wrong') {
      tone(196, 0, 0.18, 'triangle', 0.07);
      tone(164.81, 0.14, 0.2, 'triangle', 0.06);
    } else if (kind === 'complete') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.25, 'sine', 0.08));
    } else if (kind === 'tap') {
      tone(440, 0, 0.06, 'sine', 0.035);
    }
  } catch (error) {
    // Audio es un extra: si falla, no interrumpimos la lección.
  }
}

function frenchVoices() {
  if (!('speechSynthesis' in globalThis)) return [];
  return speechSynthesis.getVoices().filter((voice) =>
    voice.lang.toLowerCase().startsWith('fr') || /french|français|francais/i.test(voice.name)
  );
}

export function hasSpeech() {
  return 'speechSynthesis' in globalThis;
}

export function speak(text, rate = 0.9, onEnd) {
  if (!hasSpeech() || !text) {
    if (onEnd) onEnd(false);
    return false;
  }
  try {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = Math.min(1.3, Math.max(0.5, Number(rate) || 0.9));
    utterance.pitch = 1;
    const voices = frenchVoices();
    const preferred = voices.find((v) => /google/i.test(v.name)) || voices[0];
    if (preferred) utterance.voice = preferred;
    if (onEnd) {
      utterance.onend = () => onEnd(true);
      utterance.onerror = () => onEnd(false);
    }
    speechSynthesis.speak(utterance);
    return true;
  } catch (error) {
    if (onEnd) onEnd(false);
    return false;
  }
}

export function stopSpeaking() {
  if (hasSpeech()) {
    try { speechSynthesis.cancel(); } catch (error) { /* ignorar */ }
  }
}

export function frenchVoiceNames() {
  return frenchVoices().map((v) => v.name);
}
