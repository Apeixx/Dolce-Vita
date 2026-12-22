import { restore, start } from '../engine/game.js'

const key = 'dolce-vita.game'
let locked = false
export function load() {
  try {
    const raw = localStorage.getItem(key)
    return raw ? restore(raw) : start()
  } catch {
    locked = true
    return start()
  }
}
export function save(s, replace = false) {
  if (replace) locked = false
  if (locked) return false
  try {
    localStorage.setItem(key, JSON.stringify(s))
    return true
  } catch {
    return false
  }
}
export function exportSave(s) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: 'application/json' }))
  a.download = 'Dolce-Vita-' + s.who + '-' + s.q + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
export function preferences(prefs) {
  try {
    if (prefs) localStorage.setItem(key + '.prefs', JSON.stringify(prefs))
    return JSON.parse(localStorage.getItem(key + '.prefs')) || {}
  } catch {
    return {}
  }
}
let ctx
export function sound(advance) {
  try {
    ctx ??= new AudioContext()
    const t = ctx.currentTime
    for (const [i, f] of (advance ? [392, 493.88, 587.33] : [523.25]).entries()) {
      const tone = ctx.createOscillator(),
        gain = ctx.createGain()
      const when = t + i * 0.09
      tone.frequency.value = f
      gain.gain.setValueAtTime(0.0001, when)
      gain.gain.exponentialRampToValueAtTime(0.055, when + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.45)
      tone.connect(gain).connect(ctx.destination)
      tone.start(when)
      tone.stop(when + 0.46)
    }
  } catch {
    /* Audio is optional. */
  }
}
