import { useState } from 'react'
import { acousticPressure } from '../model/detector'
import { asset, svgPath } from '../lib/format'
import { Icon } from './Icon'

const decorativeWave = svgPath(Array.from({ length: 641 }, (_, i) => [i, 39 - 22 * acousticPressure(i / 160, 1)] as const))

/** Este contenedor admite sustituir la fotografía por una escena 3D en otra fase. */
export function MontageVisual() {
  const [paused, setPaused] = useState(false)
  return <div className="montage-visual">
    <div className="montage-topline"><span className="status-dot" /> Montaje experimental <span className="mono">MIC1 → D3</span></div>
    <figure className="montage-photo">
      <img src={asset('media/protoboard-encendido-01-1280.webp')} srcSet={`${asset('media/protoboard-encendido-01-640.webp')} 640w, ${asset('media/protoboard-encendido-01-1280.webp')} 1280w`} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 70vw, 50vw" width="1280" height="960" fetchPriority="high" alt="Montaje real del detector en dos protoboards, con micrófono electret, circuitos integrados, potenciómetros y LED encendido." />
      <figcaption><span><span className="photo-indicator" /> Registro del prototipo físico</span><span>Fotografía del proyecto</span></figcaption>
    </figure>
    <div className="hero-signal">
      <div className="signal-label"><span className="channel-dot" /> Señal sinusoidal<small>Representación ilustrativa</small></div>
      <div className={`wave-window ${paused ? 'is-paused' : ''}`} aria-hidden="true">
        <svg viewBox="0 0 320 78" preserveAspectRatio="none"><path className="wave-baseline" d="M0 39H640" /><path className="travelling-wave" d={decorativeWave} /></svg>
      </div>
      <button className="icon-button wave-toggle" type="button" aria-label={paused ? 'Reanudar onda ilustrativa' : 'Pausar onda ilustrativa'} aria-pressed={paused} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} width="15" height="15" /></button>
    </div>
  </div>
}
