const CHORD_ARPEGGIOS = [
  [220.0, 261.63, 329.63, 440.0], // Am
  [174.61, 220.0, 261.63, 349.23], // F
  [130.81, 196.0, 261.63, 329.63], // C
  [196.0, 246.94, 293.66, 392.0], // G
]

// 2 vueltas × 4 acordes × 8 notas = 64 pasos × 0.11 s ≈ 7 s
const STEP_SECONDS = 0.11
const NOTE_DURATION = 0.24
const REPEATS_PER_CHORD = 2
const PROGRESSION_LOOPS = 2

let activeContext = null
let closeTimerId = null

/**
 * Detiene el arpegio si está sonando.
 */
export function stopNeonArpeggio() {
  clearTimeout(closeTimerId)
  if (activeContext) {
    activeContext.close().catch(() => {})
    activeContext = null
  }
}

/**
 * Reproduce un arpegio retrowave de ~7 segundos usando Web Audio API.
 * Silencioso si el navegador no soporta Web Audio o bloquea la reproducción.
 */
export function playNeonArpeggio() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    stopNeonArpeggio()

    const ctx = new AudioCtx()
    activeContext = ctx

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }

    const notes = []
    for (let loop = 0; loop < PROGRESSION_LOOPS; loop += 1) {
      for (const chord of CHORD_ARPEGGIOS) {
        for (let rep = 0; rep < REPEATS_PER_CHORD; rep += 1) {
          notes.push(...chord)
        }
      }
    }

    const now = ctx.currentTime
    const totalPlaySeconds = notes.length * STEP_SECONDS
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.15, now)
    masterGain.gain.setValueAtTime(0.15, now + totalPlaySeconds - 0.8)
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + totalPlaySeconds + NOTE_DURATION)
    masterGain.connect(ctx.destination)

    notes.forEach((freq, index) => {
      const start = now + index * STEP_SECONDS
      const end = start + NOTE_DURATION

      const osc = ctx.createOscillator()
      const subOsc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const noteGain = ctx.createGain()

      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(freq, start)

      subOsc.type = 'triangle'
      subOsc.frequency.setValueAtTime(freq * 1.004, start)

      filter.type = 'lowpass'
      filter.Q.setValueAtTime(4, start)
      filter.frequency.setValueAtTime(3000, start)
      filter.frequency.exponentialRampToValueAtTime(420, end)

      noteGain.gain.setValueAtTime(0.001, start)
      noteGain.gain.linearRampToValueAtTime(0.8, start + 0.015)
      noteGain.gain.exponentialRampToValueAtTime(0.001, end)

      osc.connect(filter)
      subOsc.connect(filter)
      filter.connect(noteGain)
      noteGain.connect(masterGain)

      osc.start(start)
      subOsc.start(start)
      osc.stop(end + 0.02)
      subOsc.stop(end + 0.02)
    })

    closeTimerId = setTimeout(() => {
      if (activeContext === ctx) {
        ctx.close().catch(() => {})
        activeContext = null
      }
    }, (totalPlaySeconds + NOTE_DURATION + 0.3) * 1000)
  } catch {
    // Si Web Audio falla o no está disponible, el juego continúa sin audio.
  }
}
