import { useId, useState } from 'react'
import { acousticPressure, angularFrequencyRadiansPerSecond, periodSeconds, radiansFromDegrees, SOUND_SPEED_METERS_PER_SECOND, wavelengthMeters } from '../model/detector'
import { number, svgPath } from '../lib/format'
import { usePlotWidth } from '../hooks/usePlotWidth'
import { useTonePlayer } from '../hooks/useTonePlayer'
import { Icon } from './Icon'

const TIME_WINDOW_SECONDS = 0.004

export function SoundExplorer() {
  const [frequency, setFrequency] = useState(1000)
  const [peakPascals, setPeakPascals] = useState(1)
  const [phaseDegrees, setPhaseDegrees] = useState(0)
  const audio = useTonePlayer(frequency)
  const { ref, width } = usePlotWidth()
  const id = useId()
  const left = 46
  const right = width - 18
  const top = 44
  const bottom = 220
  const center = (top + bottom) / 2
  // Escala fija de −2 a +2 Pa: P₀ cambia la altura de la onda.
  const pixelsPerPascal = ((bottom - top) / 2 - 16) / 2
  const phaseRadians = radiansFromDegrees(phaseDegrees)
  const x = (time: number) => left + time / TIME_WINDOW_SECONDS * (right - left)
  const path = svgPath(Array.from({ length: 801 }, (_, i) => {
    const time = i / 800 * TIME_WINDOW_SECONDS
    return [x(time), center - acousticPressure(time, frequency, peakPascals, phaseRadians) * pixelsPerPascal] as const
  }))
  const period = periodSeconds(frequency)
  const reset = () => {
    audio.stop()
    audio.setVolumePercent(3)
    setFrequency(1000)
    setPeakPascals(1)
    setPhaseDegrees(0)
  }

  return <section id="fundamentos" className="section page-width" aria-labelledby="sound-title">
    <div className="section-heading"><span className="section-kicker">Fundamentos físicos</span><span className="section-context">Presión · frecuencia · periodo</span></div>
    <div className="explorer-layout">
      <div className="section-copy">
        <h2 id="sound-title">Fundamentos del sonido</h2>
        <p className="scientific-question">¿Cómo se relacionan frecuencia, periodo y longitud de onda?</p>
        <p>El sonido es una perturbación de presión que se propaga en un medio. El micrófono convierte esa variación en una señal eléctrica.</p>
        <p>Al aumentar la frecuencia, caben más ciclos en el mismo intervalo. El periodo disminuye.</p>
        <div className="equation-block">
          <math display="block" aria-label="p de t igual a P sub cero por seno de dos pi f t más fi"><mrow><mi>p</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>P</mi><mn>0</mn></msub><mi mathvariant="normal">sin</mi><mo>(</mo><mn>2</mn><mi>π</mi><mi>f</mi><mi>t</mi><mo>+</mo><mi>φ</mi><mo>)</mo></mrow></math>
          <math display="block" aria-label="Periodo T igual a uno dividido entre la frecuencia f"><mrow><mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac></mrow></math>
        </div>
        <p className="fine-print">Modelo de onda armónica: presión pico P₀ = {number(peakPascals,2)} Pa y fase φ = {number(phaseRadians,3)} rad. Se adopta v = {number(SOUND_SPEED_METERS_PER_SECOND)} m/s como aproximación constante para el aire.</p>
        <p className="fine-print">La presión en Pa pertenece al modelo matemático. La amplitud digital del altavoz no equivale a una presión acústica real sin calibración.</p>
        <div className="audio-panel">
          <div className="audio-heading"><span className={audio.playing ? 'audio-status is-playing' : 'audio-status'} role="status"><span className="channel-dot" />{audio.playing ? 'Tono en reproducción' : audio.starting ? 'Iniciando audio' : 'Audio desactivado'}</span><button className="text-button reset-parameters" type="button" onClick={reset}><Icon name="reset" width="15" height="15" /> Restablecer</button></div>
          <div className="audio-actions"><button className="button button-secondary" type="button" disabled={audio.playing || audio.starting} onClick={() => void audio.start()}><Icon name="play" width="15" height="15" /> Reproducir tono</button><button className="button button-secondary" type="button" disabled={!audio.playing && !audio.starting} onClick={audio.stop}><Icon name="stop" width="15" height="15" /> Detener</button></div>
          <label className="volume-label" htmlFor="sound-volume">Volumen digital <output htmlFor="sound-volume">{number(audio.volumePercent)} %</output></label>
          <input id="sound-volume" className="range-input" type="range" min="0" max="10" step="1" value={audio.volumePercent} aria-valuetext={`${number(audio.volumePercent)} por ciento de ganancia digital`} onChange={(event) => audio.setVolumePercent(Number(event.target.value))} />
          <p className="fine-print">Tono de la frecuencia seleccionada. Volumen inicial bajo e independiente de P₀; sin calibración de presión sonora.</p>
          {audio.error && <p className="form-error" role="alert">{audio.error}</p>}
        </div>
      </div>
      <div className="instrument sound-instrument">
        <div className="instrument-bar"><span><i className="channel-dot" /> Presión acústica</span><span>Ventana fija · 4 ms</span></div>
        <div className="plot" ref={ref}>
          <svg viewBox={`0 0 ${width} 258`} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
            <title id={`${id}-title`}>Presión acústica sinusoidal a {frequency} Hz</title>
            <desc id={`${id}-desc`}>Ventana fija de cero a cuatro milisegundos y escala de menos dos a más dos pascales. Amplitud pico {number(peakPascals,2)} pascales, fase {number(phaseDegrees)} grados y periodo {number(period * 1000, 3)} milisegundos.</desc>
            <defs><clipPath id={`${id}-clip`}><rect x={left} y={top} width={right-left} height={bottom-top} /></clipPath></defs>
            {Array.from({ length: 17 }, (_, i) => <line key={i} className={i % 4 === 0 ? 'plot-grid' : 'plot-grid-minor'} x1={x(i * 0.00025)} x2={x(i * 0.00025)} y1={top} y2={bottom} />)}
            {[-2, -1, 0, 1, 2].map((p) => <line key={p} className={p === 0 ? 'plot-zero' : 'plot-grid'} x1={left} x2={right} y1={center-p*pixelsPerPascal} y2={center-p*pixelsPerPascal} />)}
            {[2, 0, -2].map((p) => <text key={p} className="plot-text" x={left-10} y={center-p*pixelsPerPascal+4} textAnchor="end">{p > 0 ? '+' : ''}{number(p)}</text>)}
            {[0, 1, 2, 3, 4].map((ms) => <text key={ms} className="plot-text" x={x(ms/1000)} y={bottom+20} textAnchor={ms === 0 ? 'start' : ms === 4 ? 'end' : 'middle'}>{ms}{ms === 4 ? ' ms' : ''}</text>)}
            <text className="plot-unit" x={right} y={17} textAnchor="end">p(t) / Pa</text>
            <path className="period-bracket" d={`M${left} 34v-8H${x(period)}v8`} />
            <text className="plot-period" x={(left+x(period))/2} y={17} textAnchor="middle">T</text>
            <path className="signal-path cyan-stroke" d={path} clipPath={`url(#${id}-clip)`} />
          </svg>
        </div>
        <div className="instrument-controls">
          <div className="control-readouts"><label htmlFor="sound-frequency">Frecuencia f <output htmlFor="sound-frequency">{number(frequency)} <span>Hz</span></output></label><div className="period-readout">Periodo T<output data-testid="sound-period">{number(period*1000, 3)} <span>ms</span></output></div></div>
          <input id="sound-frequency" className="range-input" type="range" min="250" max="2500" step="25" value={frequency} aria-valuetext={`${frequency} hercios; periodo ${number(period*1000, 3)} milisegundos`} onChange={(event) => setFrequency(Number(event.target.value))} />
          <div className="range-endpoints"><span>250 Hz</span><span>2500 Hz</span></div>
          <div className="frequency-presets" aria-label="Frecuencias de ejemplo">{[500,1000,2000].map((hz) => <button key={hz} type="button" className={frequency === hz ? 'is-selected' : ''} aria-pressed={frequency === hz} onClick={() => setFrequency(hz)}>{number(hz)} Hz</button>)}</div>
          <div className="sound-parameter-controls">
            <div className="parameter-control">
              <label htmlFor="sound-amplitude">Amplitud de presión P₀ <output htmlFor="sound-amplitude">{number(peakPascals,2)} <small>Pa</small></output></label>
              <input id="sound-amplitude" className="range-input" type="range" min="0" max="2" step="0.05" value={peakPascals} aria-valuetext={`${number(peakPascals,2)} pascales, amplitud pico del modelo`} onChange={(event) => setPeakPascals(Number(event.target.value))} />
              <div className="range-endpoints"><span>0 Pa</span><span>2 Pa</span></div>
            </div>
            <div className="parameter-control">
              <label htmlFor="sound-phase">Fase inicial φ <output htmlFor="sound-phase">{number(phaseDegrees)}<small>°</small></output></label>
              <input id="sound-phase" className="range-input yellow-range" type="range" min="0" max="360" step="5" value={phaseDegrees} aria-valuetext={`${number(phaseDegrees)} grados; ${number(phaseRadians,3)} radianes`} onChange={(event) => setPhaseDegrees(Number(event.target.value))} />
              <div className="range-endpoints"><span>0°</span><span>360°</span></div>
            </div>
          </div>
          <dl className="sound-derived-values">
            <div><dt>Frecuencia angular ω = 2πf</dt><dd data-testid="sound-omega">{number(angularFrequencyRadiansPerSecond(frequency),2)} <small>rad/s</small></dd></div>
            <div><dt>Longitud de onda λ = v/f</dt><dd data-testid="sound-wavelength">{number(wavelengthMeters(frequency),3)} <small>m</small></dd></div>
          </dl>

        </div>
      </div>
    </div>
  </section>
}
