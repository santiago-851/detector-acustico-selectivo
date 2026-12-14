import { useId, useState } from 'react'
import { FILTER, filterDecibels, filterMagnitude, logarithmicFrequencies } from '../model/detector'
import { number, svgPath } from '../lib/format'
import { usePlotWidth } from '../hooks/usePlotWidth'
import { frequencyInputValue, parseFrequencyHz } from '../lib/frequencyInput'

const MIN_HZ = 100
const MAX_HZ = 20000
const FREQUENCIES = [...logarithmicFrequencies(MIN_HZ, MAX_HZ, 601), FILTER.centerHz].sort((a,b) => a-b)

export function FilterExplorer() {
  const [frequency, setFrequency] = useState(FILTER.centerHz)
  const [frequencyText, setFrequencyText] = useState(frequencyInputValue(FILTER.centerHz))
  const [inputError, setInputError] = useState('')
  const selectFrequency = (hz: number) => {
    setFrequency(hz)
    setFrequencyText(frequencyInputValue(hz))
    setInputError('')
  }
  const { ref, width } = usePlotWidth()
  const id = useId()
  const left = 46
  const right = width-20
  const top = 36
  const bottom = 260
  const x = (hz: number) => left + Math.log(hz/MIN_HZ)/Math.log(MAX_HZ/MIN_HZ)*(right-left)
  const y = (db: number) => top + (2-db)/47*(bottom-top)
  const gain = filterMagnitude(frequency)
  const db = filterDecibels(frequency)
  const cutoffDb = filterDecibels(FILTER.centerHz) - 10*Math.log10(2)
  const path = svgPath(FREQUENCIES.map((hz) => [x(hz),y(filterDecibels(hz))] as const))
  const ticks = width < 340 ? [100,500,2000,20000] : width < 520 ? [100,500,2000,10000,20000] : [100,200,500,1000,2000,5000,10000,20000]
  const sliderValue = Math.log(frequency/MIN_HZ)/Math.log(MAX_HZ/MIN_HZ)*1000

  return <section id="laboratorio" className="section page-width" aria-labelledby="filter-title">
    <div className="section-heading"><span className="section-kicker">Laboratorio virtual</span><span className="model-label"><span className="channel-dot green-dot" /> Modelo teórico</span></div>
    <div className="explorer-layout filter-layout">
      <div className="section-copy"><h2 id="filter-title">Respuesta en frecuencia</h2><p className="scientific-question">¿Qué frecuencias atraviesan el filtro con mayor ganancia?</p><p>El filtro pasabanda MFB favorece las frecuencias próximas a su centro. Mueve la frecuencia de entrada y explora su ganancia ideal.</p>
        <div className="filter-equation">
          <math display="block" aria-label="Módulo de H de j dos pi f igual a G dividido entre la raíz cuadrada de uno más Q al cuadrado por f sobre f cero menos f cero sobre f, todo al cuadrado"><mrow><mo stretchy="false">|</mo><mi>H</mi><mo stretchy="false">(</mo><mi>j</mi><mn>2</mn><mi>π</mi><mi>f</mi><mo stretchy="false">)</mo><mo stretchy="false">|</mo><mo>=</mo><mfrac><mi>G</mi><msqrt><mrow><mn>1</mn><mo>+</mo><msup><mi>Q</mi><mn>2</mn></msup><msup><mrow><mo>(</mo><mfrac><mi>f</mi><msub><mi>f</mi><mn>0</mn></msub></mfrac><mo>−</mo><mfrac><msub><mi>f</mi><mn>0</mn></msub><mi>f</mi></mfrac><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mfrac></mrow></math>
        </div>
        <p className="fine-print">Operacional ideal, C3 = C4 = 10 nF y régimen lineal. Ecuación del documento de diseño, pp. 7–8. No incluye tolerancias, saturación ni una simulación SPICE.</p>
        <div className="filter-insight"><span className="insight-rule" /><p>Estar dentro de la banda no garantiza el encendido del LED: también intervienen amplitud, ganancia, umbral e histéresis.</p></div>
      </div>
      <div className="instrument filter-instrument">
        <div className="instrument-bar"><span><i className="channel-dot green-dot" /> Respuesta en frecuencia</span><span>Magnitud · dB</span></div>
        <div className="plot bode-plot" ref={ref}>
          <svg viewBox={`0 0 ${width} 301`} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
            <title id={`${id}-title`}>Respuesta ideal del filtro pasabanda, frecuencia de entrada {number(frequency,2)} Hz</title>
            <desc id={`${id}-desc`}>Frecuencia en escala logarítmica de 100 a 20000 Hz. Centro en {number(FILTER.centerHz,2)} Hz; cortes de media potencia en {number(FILTER.lowerHz,2)} y {number(FILTER.upperHz,2)} Hz. Ganancia actual {number(gain,4)} voltios por voltio, equivalente a {number(db,2)} decibelios.</desc>
            <defs><clipPath id={`${id}-clip`}><rect x={left} y={top} width={right-left} height={bottom-top} /></clipPath><linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#34D399" stopOpacity="0.15" /><stop offset="1" stopColor="#34D399" stopOpacity="0" /></linearGradient></defs>
            <rect className="passband-region" x={x(FILTER.lowerHz)} y={top} width={x(FILTER.upperHz)-x(FILTER.lowerHz)} height={bottom-top} />
            {ticks.map((hz) => <g key={hz}><line className="plot-grid" x1={x(hz)} x2={x(hz)} y1={top} y2={bottom} /><text className="plot-text" x={x(hz)} y={bottom+22} textAnchor={hz === MIN_HZ ? 'start' : hz === MAX_HZ ? 'end' : 'middle'}>{hz >= 1000 ? `${number(hz/1000)}k` : number(hz)}</text></g>)}
            {[0,-10,-20,-30,-40].map((level) => <g key={level}><line className={level === 0 ? 'plot-zero' : 'plot-grid'} x1={left} x2={right} y1={y(level)} y2={y(level)} /><text className="plot-text" x={left-10} y={y(level)+4} textAnchor="end">{level}</text></g>)}
            <g clipPath={`url(#${id}-clip)`}>
              <path d={`${path} L${right},${bottom} L${left},${bottom} Z`} fill={`url(#${id}-area)`} />
              <line className="cutoff-line" x1={left} x2={right} y1={y(cutoffDb)} y2={y(cutoffDb)} />
              {[FILTER.lowerHz,FILTER.upperHz].map((hz) => <g key={hz}><line className="cutoff-vertical" x1={x(hz)} x2={x(hz)} y1={y(cutoffDb)} y2={bottom} /><circle className="cutoff-point" cx={x(hz)} cy={y(cutoffDb)} r="3" /></g>)}
              <path className="signal-path green-stroke" d={path} />
              <line className="cursor-line" x1={x(frequency)} x2={x(frequency)} y1={top} y2={bottom} />
              <circle className="frequency-halo" cx={x(frequency)} cy={y(db)} r="11" /><circle className="frequency-point" cx={x(frequency)} cy={y(db)} r="4.5" />
            </g>
            <text className="plot-unit" x={left} y={16}>20 log₁₀ |H|</text><text className="plot-band-label" x={x(FILTER.centerHz)} y={16} textAnchor="middle">f₀</text>
            <text className="plot-cutoff-label" x={x(FILTER.lowerHz)-10} y={y(cutoffDb)-10} textAnchor="end">fL</text>
            <text className="plot-cutoff-label" x={x(FILTER.upperHz)+10} y={y(cutoffDb)-10}>fH</text>
            <path className="bandwidth-bracket" d={`M${x(FILTER.lowerHz)} ${bottom-9}v-6H${x(FILTER.upperHz)}v6`} />
            <text className="plot-band-label" x={x(FILTER.centerHz)} y={bottom-25} textAnchor="middle">BW</text>
            <text className="cutoff-label" x={right-3} y={y(cutoffDb)+15} textAnchor="end">−3,01 dB del pico</text>
            <text className="plot-unit" x={right} y={298} textAnchor="end">f / Hz</text>
          </svg>
        </div>
        <div className="filter-readouts"><div><span>Frecuencia de entrada</span><output htmlFor="filter-frequency" data-testid="filter-frequency">{number(frequency,2)} <small>Hz</small></output></div><div><span>Ganancia instantánea</span><output data-testid="filter-gain">{number(gain,4)} <small>V/V</small></output></div><div><span>Magnitud</span><output data-testid="filter-db">{number(db,2)} <small>dB</small></output></div></div>
        <div className="instrument-controls filter-controls"><label className="sr-only" htmlFor="filter-frequency">Frecuencia de entrada del filtro, escala logarítmica</label><input id="filter-frequency" className="range-input green-range" type="range" min="0" max="1000" step="1" value={sliderValue} aria-valuetext={`${number(frequency,2)} hercios; ganancia ${number(gain,4)} voltios por voltio`} onChange={(event) => selectFrequency(MIN_HZ*(MAX_HZ/MIN_HZ)**(Number(event.target.value)/1000))} /><div className="range-endpoints"><span>100 Hz</span><span>Escala logarítmica</span><span>20 kHz</span></div>
          <form className="exact-frequency-form" onSubmit={(event) => {
            event.preventDefault()
            const hz = parseFrequencyHz(frequencyText, MIN_HZ, MAX_HZ)
            if (hz === null) { setInputError('Introduce una frecuencia entre 100 y 20000 Hz, sin separadores de miles.'); return }
            selectFrequency(hz)
          }}>
            <label htmlFor="exact-filter-frequency">Frecuencia exacta <span>Hz</span></label>
            <div className="exact-frequency-entry"><input id="exact-filter-frequency" type="text" inputMode="decimal" autoComplete="off" spellCheck={false} value={frequencyText} aria-invalid={Boolean(inputError)} aria-describedby="exact-frequency-help" onChange={(event) => { setFrequencyText(event.target.value); setInputError('') }} /><button className="button button-secondary" type="submit">Aplicar</button></div>
            <p id="exact-frequency-help" className={inputError ? 'form-error' : 'fine-print'} role={inputError ? 'alert' : undefined}>{inputError || 'Usa coma decimal. Las lecturas se redondean; el modelo conserva la precisión interna.'}</p>
          </form>
          <div className="frequency-presets filter-presets" aria-label="Frecuencias de referencia">{[500,1000,5000].map((hz) => <button key={hz} type="button" className={frequency === hz ? 'is-selected' : ''} aria-pressed={frequency === hz} onClick={() => selectFrequency(hz)}>{number(hz)} Hz</button>)}</div>
          <div className="filter-landmarks" aria-label="Seleccionar frecuencias características">{[['fL · Corte inferior',FILTER.lowerHz],['f₀ · Frecuencia central',FILTER.centerHz],['fH · Corte superior',FILTER.upperHz]].map(([label,hz]) => <button key={label} type="button" className={Math.abs(frequency-Number(hz)) < 0.001 ? 'is-selected' : ''} aria-pressed={Math.abs(frequency-Number(hz)) < 0.001} onClick={() => selectFrequency(Number(hz))}><span>{label}</span><strong>{number(Number(hz),2)} <small>Hz</small></strong></button>)}</div>
        </div>
        <div className="bandwidth-note"><span>BW = fH − fL</span><strong>{number(FILTER.bandwidthHz,2)} Hz</strong><span>Gmáx = {number(FILTER.peakGain,4)} V/V</span></div>
      </div>
    </div>
  </section>
}
