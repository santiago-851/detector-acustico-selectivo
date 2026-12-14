import { useCallback, useEffect, useRef, useState } from 'react'

interface ToneEngine {
  context: AudioContext
  oscillator: OscillatorNode
  gain: GainNode
  started: boolean
}

function dispose(engine: ToneEngine | null) {
  if (!engine) return
  if (engine.started) engine.oscillator.stop()
  engine.oscillator.disconnect()
  engine.gain.disconnect()
  void engine.context.close().catch(() => {})
}

/** El volumen digital es independiente de la presión modelada; no hay calibración SPL. */
export function useTonePlayer(frequencyHz: number) {
  const engineRef = useRef<ToneEngine | null>(null)
  const generation = useRef(0)
  const currentFrequency = useRef(frequencyHz)
  const currentVolume = useRef(3)
  const [volumePercent, setVolumePercent] = useState(3)
  const [playing, setPlaying] = useState(false)
  const [starting, setStarting] = useState(false)
  const [error, setError] = useState('')

  const stop = useCallback(() => {
    generation.current += 1
    const engine = engineRef.current
    engineRef.current = null
    if (engine?.started) {
      const now = engine.context.currentTime
      engine.gain.gain.cancelScheduledValues(now)
      engine.gain.gain.setTargetAtTime(0, now, 0.008)
      engine.oscillator.onended = () => {
        engine.oscillator.disconnect()
        engine.gain.disconnect()
        void engine.context.close().catch(() => {})
      }
      engine.oscillator.stop(now + 0.04)
    } else dispose(engine)
    setPlaying(false)
    setStarting(false)
  }, [])

  useEffect(() => {
    currentFrequency.current = frequencyHz
    const engine = engineRef.current
    if (engine?.started) engine.oscillator.frequency.setTargetAtTime(frequencyHz, engine.context.currentTime, 0.015)
  }, [frequencyHz])

  useEffect(() => {
    currentVolume.current = volumePercent
    const engine = engineRef.current
    if (engine?.started) engine.gain.gain.setTargetAtTime(volumePercent / 100, engine.context.currentTime, 0.015)
  }, [volumePercent])

  useEffect(() => {
    const onVisibility = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', stop)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', stop)
      generation.current += 1
      dispose(engineRef.current)
      engineRef.current = null
    }
  }, [stop])

  const start = async () => {
    if (engineRef.current) return
    if (typeof AudioContext === 'undefined') {
      setError('Este navegador no admite la reproducción de tonos mediante Web Audio.')
      return
    }
    const operation = ++generation.current
    let engine: ToneEngine | null = null
    setStarting(true)
    setError('')
    try {
      // El contexto solo se crea tras pulsar Reproducir tono.
      const context = new AudioContext()
      engine = { context, oscillator: context.createOscillator(), gain: context.createGain(), started: false }
      engineRef.current = engine
      engine.oscillator.type = 'sine'
      engine.gain.gain.value = 0
      engine.oscillator.connect(engine.gain)
      engine.gain.connect(context.destination)
      await context.resume()
      if (operation !== generation.current || engineRef.current !== engine) return
      engine.oscillator.frequency.value = currentFrequency.current
      engine.oscillator.start()
      engine.started = true
      engine.gain.gain.linearRampToValueAtTime(currentVolume.current / 100, context.currentTime + 0.03)
      setPlaying(true)
    } catch {
      if (operation === generation.current) {
        dispose(engine)
        engineRef.current = null
        setPlaying(false)
        setError('No se pudo iniciar el audio. Vuelve a pulsar Reproducir tono.')
      }
    } finally {
      if (operation === generation.current) setStarting(false)
    }
  }

  return { start, stop, playing, starting, volumePercent, setVolumePercent, error }
}
