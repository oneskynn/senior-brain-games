// 음성은 브라우저의 한국어 읽어주기(Web Speech), 효과음은 Web Audio로 만든다.
let enabled = true
let ctx

export function setSoundEnabled(on) {
  enabled = on
  if (!on) stopSpeaking()
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel()
}

export function speak(text) {
  const synth = window.speechSynthesis
  if (!enabled || !synth) return
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'ko-KR'
  u.rate = 0.85
  const voice = synth.getVoices().find((v) => v.lang.replace('_', '-').startsWith('ko'))
  if (voice) u.voice = voice
  synth.speak(u)
}

function notes(freqs, gap, volume) {
  if (!enabled) return
  const AC = window.AudioContext ?? window.webkitAudioContext
  if (!AC) return
  ctx ??= new AC()
  ctx.resume()
  freqs.forEach((f, i) => {
    const t = ctx.currentTime + i * gap
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = f
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(volume, t + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.75)
  })
}

export const playFlip = () => notes([330], 0, 0.06)
export const playMatch = () => notes([523, 784], 0.14, 0.14)
export const playComplete = () => notes([392, 523, 659, 784], 0.2, 0.14)
