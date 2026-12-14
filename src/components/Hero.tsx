import { MontageVisual } from './MontageVisual'
import { Icon } from './Icon'
import { FILTER } from '../model/detector'
import { number } from '../lib/format'

export function Hero() {
  return <section id="inicio" className="hero-section" aria-labelledby="hero-title">
    <div className="hero-grid page-width">
      <div className="hero-copy">
        <p className="institution">UNIVERSIDAD NACIONAL DE COLOMBIA<span>INGENIERÍA FÍSICA — TALLER IV</span></p>
        <h1 id="hero-title">Detector<br />acústico<br />selectivo<span className="title-stop">.</span></h1>
        <p className="hero-description">Diseño, construcción y caracterización de un sistema analógico de detección selectiva de frecuencias.</p>
        <div className="hero-actions"><a className="button button-primary" href="#circuito">Explorar el sistema <Icon name="arrow" /></a><a className="button button-secondary" href="#laboratorio">Laboratorio virtual <Icon name="wave" /></a></div>
        <p className="hero-author">Santiago Roberto Saiz <span>Sede Medellín</span></p>
      </div>
      <MontageVisual />
    </div>
    <div className="hero-bottom page-width">
      <dl className="nominal-parameters" aria-label="Parámetros nominales teóricos">
        <div><dt>Frecuencia central</dt><dd>{number(FILTER.centerHz/1000,3)} <span>kHz</span></dd></div>
        <div><dt>Factor de calidad <span className="sr-only">adimensional</span></dt><dd><span className="quality-symbol">Q = </span>{number(FILTER.qualityFactor,2)}</dd></div>
        <div><dt>Ancho de banda</dt><dd>{number(FILTER.bandwidthHz,1)} <span>Hz</span></dd></div>
        <div><dt>Alimentación</dt><dd>±9 <span>V</span></dd></div>
      </dl>
      <div className="hero-footnote"><span>Parámetros nominales del diseño ideal</span><a href="#fundamentos">De la presión acústica a la luz <Icon name="down" width="15" height="15" /></a></div>
    </div>
  </section>
}
