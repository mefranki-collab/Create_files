let audioCtx: AudioContext | null = null

function ctx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    audioCtx = new AC()
  }
  return audioCtx
}

export type ToneKind = 'spin' | 'reveal' | 'success' | 'fail' | 'timeout' | 'tap'

export function playTone(enabled: boolean, kind: ToneKind): void {
  if (!enabled) return
  const ac = ctx()
  if (!ac) return
  void ac.resume()

  const now = ac.currentTime
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.connect(gain)
  gain.connect(ac.destination)

  const map: Record<ToneKind, { freq: number; dur: number; type: OscillatorType }> = {
    spin: { freq: 440, dur: 0.08, type: 'triangle' },
    reveal: { freq: 660, dur: 0.15, type: 'sine' },
    success: { freq: 880, dur: 0.2, type: 'sine' },
    fail: { freq: 220, dur: 0.25, type: 'sawtooth' },
    timeout: { freq: 330, dur: 0.3, type: 'square' },
    tap: { freq: 520, dur: 0.05, type: 'sine' },
  }

  const conf = map[kind]
  osc.type = conf.type
  osc.frequency.setValueAtTime(conf.freq, now)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + conf.dur)
  osc.start(now)
  osc.stop(now + conf.dur + 0.02)
}

export function vibrate(enabled: boolean, pattern: number | number[] = 15): void {
  if (!enabled) return
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    navigator.vibrate(pattern)
  }
}
