import { useState } from 'react'
import { CIRCUIT_STAGES } from '../data/stages'
import { asset } from '../lib/format'
import { Icon } from './Icon'

export function CircuitArchitecture() {
  const [selected, setSelected] = useState(2)
  const stage = CIRCUIT_STAGES[selected]!
  return <section id="circuito" className="section circuit-section" aria-labelledby="circuit-title">
    <div className="page-width">
      <div className="section-heading"><span className="section-kicker">Arquitectura electrónica</span><span className="section-context">Nueve etapas. Un recorrido de señal.</span></div>
      <div className="wide-section-intro"><h2 id="circuit-title">Arquitectura del detector acústico</h2><p><span className="scientific-question">¿Cómo se transforma una señal acústica en una alerta luminosa?</span>Una cadena analógica conecta la captación con la decisión. Selecciona una etapa para seguir la señal y reconocer sus componentes.</p></div>
      <ol className="signal-chain" aria-label="Etapas del detector en orden de procesamiento">
        {CIRCUIT_STAGES.map((item, index) => <li key={item.id} className={`stage-node color-${item.color} ${index === selected ? 'is-active' : ''}`}><button id={`stage-${item.id}`} type="button" aria-pressed={selected === index} aria-controls="stage-detail" onClick={() => setSelected(index)}><span className="node-line"><span className="node-dot" /><span className="stage-number">{String(index+1).padStart(2,'0')}</span></span><span className="stage-name">{item.shortName}</span></button></li>)}
      </ol>
      <div id="stage-detail" className={`stage-detail color-${stage.color}`} role="region" aria-labelledby={`stage-${stage.id}`}>
        <div className="stage-explanation"><span className="detail-index" aria-hidden="true">{String(selected+1).padStart(2,'0')}</span><div><p className="stage-detail-label">Etapa seleccionada</p><h3>{stage.name}</h3><p>{stage.function}</p></div></div>
        <dl className="stage-specifications"><div className="component-spec"><dt>Componentes principales</dt><dd>{stage.components}</dd></div><div><dt>Entrada</dt><dd>{stage.input}</dd></div><div><dt>Salida</dt><dd>{stage.output}</dd></div><div className="test-point-spec"><dt>Punto de prueba / nodo del diseño</dt><dd>{stage.testPoint}</dd></div></dl>
        <div className="stage-source"><span>Fuente: documento de diseño, p. {stage.sourcePage}. Nodos del plano; continuidad física pendiente de verificar.</span><a href={asset(`documents/diseno-detector.pdf#page=${stage.sourcePage}`)} target="_blank" rel="noreferrer">Consultar diseño <Icon name="arrow" width="16" height="16" /></a></div>
      </div>
    </div>
  </section>
}
