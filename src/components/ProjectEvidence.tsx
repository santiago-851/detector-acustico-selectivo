import { useRef, useState } from 'react'
import { asset } from '../lib/format'
import { Icon } from './Icon'
import { GalleryViewer } from './GalleryViewer'

const photographs = [
  { name: 'protoboard-encendido-01', label: 'Vista general · LED encendido', alt: 'Vista general del detector en protoboard con el LED encendido.' },
  { name: 'protoboard-lateral', label: 'Vista lateral del montaje', alt: 'Vista lateral del montaje que muestra los dos potenciómetros y el LED encendido.' },
  { name: 'protoboard-superior-02', label: 'Vista superior · componentes', alt: 'Vista superior del detector con micrófono, integrados, componentes discretos y conexiones.' },
  { name: 'protoboard-superior-01', label: 'Vista superior · distribución', alt: 'Distribución de los componentes sobre las dos protoboards del proyecto.' },
  { name: 'protoboard-encendido-02', label: 'Segunda vista · LED encendido', alt: 'Segunda fotografía del prototipo con el LED encendido y los cables de alimentación.' },
] as const

export function ProjectEvidence() {
  const [selected, setSelected] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const galleryTrigger = useRef<HTMLButtonElement>(null)
  const photo = photographs[selected]!
  return <section id="resultados" className="section evidence-section" aria-labelledby="evidence-title"><div className="page-width">
    <div className="section-heading"><span className="section-kicker">Del diseño al montaje</span><span className="section-context">Registro físico del proyecto</span></div>
    <div className="evidence-layout"><div className="section-copy"><h2 id="evidence-title">Montaje experimental</h2><p className="scientific-question">¿Qué permite comprobar una fotografía del prototipo?</p><p>El diseño ya tiene un montaje físico documentado. Estas fotografías muestran sus componentes y el indicador luminoso en funcionamiento.</p><div className="evidence-status"><span className="status-dot" /><span>Montaje fotografiado<strong>5 vistas del montaje</strong></span></div><div className="evidence-status pending"><span className="status-ring" /><span>Caracterización experimental<strong>Pendiente de incorporar mediciones</strong></span></div><p className="fine-print">El documento de diseño presenta predicciones ideales. Las fotografías no verifican todos los valores y conexiones ni sustituyen las mediciones de ganancia, banda e histéresis.</p></div>
      <div className="photo-gallery">
        <figure>
          <button ref={galleryTrigger} type="button" className="gallery-open" aria-label={`Abrir visor de fotografías: ${photo.label}`} onClick={() => setViewerOpen(true)}>
            <img src={asset(`media/${photo.name}-1280.webp`)} srcSet={`${asset(`media/${photo.name}-640.webp`)} 640w, ${asset(`media/${photo.name}-1280.webp`)} 1280w`} sizes="(max-width: 800px) 100vw, 55vw" width="1280" height="960" loading="lazy" decoding="async" alt={photo.alt} />
            <span className="gallery-expand"><Icon name="expand" width="16" height="16" /> Ampliar fotografía</span>
          </button>
          <figcaption><span>{photo.label}</span><span className="mono">{String(selected+1).padStart(2,'0')} / 05</span></figcaption>
        </figure>
        <div className="gallery-thumbnails" aria-label="Seleccionar fotografía del montaje">{photographs.map((item,index) => <button key={item.name} type="button" aria-label={`Ver fotografía: ${item.label}`} aria-pressed={selected === index} className={selected === index ? 'is-selected' : ''} onClick={() => setSelected(index)}><img src={asset(`media/${item.name}-640.webp`)} alt="" width="128" height="96" loading="lazy" /></button>)}</div>
        <GalleryViewer open={viewerOpen} source={asset(`media/${photo.name}-1280.webp`)} alt={photo.alt} label={photo.label} index={selected} count={photographs.length} onPrevious={() => setSelected((value) => (value+photographs.length-1)%photographs.length)} onNext={() => setSelected((value) => (value+1)%photographs.length)} onClose={() => { setViewerOpen(false); galleryTrigger.current?.focus({ preventScroll: true }) }} />
      </div>
    </div>
  </div></section>
}

export function NextPhases() {
  return <section className="future-section page-width" aria-labelledby="future-title"><div className="future-heading"><span className="section-kicker">Futuras fases</span><h2 id="future-title">Desarrollo previsto</h2><p>La interfaz y el modelo matemático seguirán creciendo en módulos independientes.</p></div><div className="future-list"><article id="modelo-tridimensional"><span className="pending-label">Arquitectura aprobada</span><h3>Explorador del circuito</h3><p>Esquemático, protoboard 2D, protoboard 3D y fotografías, sincronizados mediante identificadores y los 14 pasos de montaje. Pendiente de implementación.</p></article><article><span className="pending-label">Próxima fase</span><h3>Simulador electrónico</h3><p>Generador, osciloscopio, FFT y cadena completa con amplitud, ganancia, umbral, histéresis y respuesta temporal.</p></article><article><span className="pending-label">Próxima fase</span><h3>Modo presentación</h3><p>Recorrido guiado para la sustentación, con navegación por secciones y etapas. La comparación experimental requiere mediciones reales.</p></article></div></section>
}

export function Documentation() {
  return <section id="documentacion" className="section documentation-section page-width" aria-labelledby="docs-title">
    <div className="section-heading"><span className="section-kicker">Documentación</span><span className="section-context">Fuentes del proyecto</span></div>
    <div className="documentation-layout">
      <div><h2 id="docs-title">Documentación técnica</h2><p className="scientific-question">¿Qué modelos y conexiones sustentan el diseño?</p><p>Consulta las ecuaciones, los componentes y el mapa de conexiones que sustentan esta experiencia.</p></div>
      <div className="document-list">
        {[
          { title: 'Documento de diseño', description: 'Fundamentos, ecuaciones y plan de caracterización', meta: 'PDF · 17 páginas · 405 kB', path: 'diseno-detector.pdf', filename: 'Detector_acustico_selectivo_Taller_IV.pdf' },
          { title: 'Esquemático electrónico', description: 'Etapas, nodos, componentes y alimentación', meta: 'PDF · 1 página · 32,5 kB', path: 'esquema-electronico.pdf', filename: 'Detector_Taller_IV.pdf' },
        ].map((document) => <article className="document-entry" key={document.path}>
          <Icon name="document" width="27" height="27" />
          <div className="document-info"><h3>{document.title}</h3><p>{document.description}</p><span className="document-meta">{document.meta}</span>
            <div className="document-actions"><a href={asset(`documents/${document.path}`)} target="_blank" rel="noreferrer" aria-label={`Visualizar ${document.title.toLowerCase()}, PDF en otra pestaña`}>Visualizar <Icon name="arrow" width="15" height="15" /></a><a href={asset(`documents/${document.path}`)} download={document.filename} aria-label={`Descargar ${document.title.toLowerCase()}, PDF`}>Descargar <Icon name="download" width="15" height="15" /></a></div>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}
