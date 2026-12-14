import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { number } from '../lib/format'
import { Icon } from './Icon'

interface GalleryViewerProps {
  open: boolean
  source: string
  alt: string
  label: string
  index: number
  count: number
  onPrevious: () => void
  onNext: () => void
  onClose: () => void
}

export function GalleryViewer({ open, source, alt, label, index, count, onPrevious, onNext, onClose }: GalleryViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const surface = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const [zoom, setZoom] = useState(1)
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState('')

  useEffect(() => {
    const element = dialog.current
    if (!element || !open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element.showModal()
    closeButton.current?.focus()
    const onFullscreen = () => setFullscreen(document.fullscreenElement === surface.current)
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreen)
      document.body.style.overflow = previousOverflow
      if (document.fullscreenElement && element.contains(document.fullscreenElement)) void document.exitFullscreen().catch(() => {})
      if (element.open) element.close()
    }
  }, [open])

  useEffect(() => {
    const element = viewport.current
    if (!element || !open) return
    element.scrollLeft = (element.scrollWidth-element.clientWidth)/2
    element.scrollTop = (element.scrollHeight-element.clientHeight)/2
  }, [zoom, source, open])

  const previous = () => { setZoom(1); onPrevious() }
  const next = () => { setZoom(1); onNext() }
  const close = () => dialog.current?.close()
  const changeZoom = (delta: number) => setZoom((value) => Math.max(1,Math.min(3,value+delta)))
  const toggleFullscreen = async () => {
    setFullscreenError('')
    try {
      if (document.fullscreenElement === surface.current) await document.exitFullscreen()
      else await surface.current?.requestFullscreen()
    } catch {
      setFullscreenError('La pantalla completa no está disponible. Puedes seguir usando este visor.')
    }
  }

  const beginDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (zoom === 1 || event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = { x: event.clientX, y: event.clientY, left: event.currentTarget.scrollLeft, top: event.currentTarget.scrollTop }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  return <dialog ref={dialog} className="photo-viewer" aria-labelledby="photo-viewer-title" aria-describedby="photo-viewer-help" onClose={() => { setZoom(1); setFullscreen(false); setFullscreenError(''); onClose() }} onCancel={(event) => { event.preventDefault(); close() }} onKeyDown={(event) => {
    if (event.key === 'Tab') {
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]')).filter((element) => element.getClientRects().length > 0)
      const first = controls[0]
      const last = controls.at(-1)
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    if (event.key === 'ArrowLeft') { event.preventDefault(); previous() }
    if (event.key === 'ArrowRight') { event.preventDefault(); next() }
    if (event.key === '+' || event.key === '=') { event.preventDefault(); changeZoom(0.5) }
    if (event.key === '-') { event.preventDefault(); changeZoom(-0.5) }
    if (event.key === '0') { event.preventDefault(); setZoom(1) }
  }}>
    <div className="viewer-surface" ref={surface}>
      <div className="viewer-toolbar">
        <div><p className="viewer-counter">Fotografía {number(index+1)} de {number(count)}</p><h3 id="photo-viewer-title">{label}</h3></div>
        <div className="viewer-tools">
          <button type="button" className="icon-button" aria-label="Reducir ampliación" disabled={zoom === 1} onClick={() => changeZoom(-0.5)}><Icon name="minus" /></button>
          <output aria-label="Ampliación" className="mono">{number(zoom*100)} %</output>
          <button type="button" className="icon-button" aria-label="Ampliar imagen" disabled={zoom === 3} onClick={() => changeZoom(0.5)}><Icon name="plus" /></button>
          <button type="button" className="text-button viewer-fit" onClick={() => setZoom(1)}>Ajustar</button>
          {document.fullscreenEnabled && <button type="button" className="icon-button" aria-label={fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'} onClick={() => void toggleFullscreen()}><Icon name="expand" /></button>}
          <button ref={closeButton} type="button" className="icon-button viewer-close" aria-label="Cerrar visor de fotografías" onClick={close}><Icon name="close" /></button>
        </div>
      </div>
      <div className={`viewer-viewport ${zoom > 1 ? 'is-zoomed' : ''}`} ref={viewport} onPointerDown={beginDrag} onPointerMove={(event) => {
        if (!drag.current) return
        event.currentTarget.scrollLeft = drag.current.left-(event.clientX-drag.current.x)
        event.currentTarget.scrollTop = drag.current.top-(event.clientY-drag.current.y)
      }} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
        <div className="viewer-image-wrapper" style={{ width: `${zoom*100}%`, height: `${zoom*100}%` }}>
          {open && <img src={source} alt={alt} draggable={false} />}
        </div>
      </div>
      <div className="viewer-footer">
        <button type="button" className="button button-secondary" onClick={previous}><span aria-hidden="true">←</span> Anterior</button>
        <p id="photo-viewer-help">← / → para navegar · + / − para ampliar · Esc para cerrar{zoom > 1 ? ' · Arrastra para desplazar' : ''}</p>
        <button type="button" className="button button-secondary" onClick={next}>Siguiente <Icon name="arrow" width="16" height="16" /></button>
      </div>
      {fullscreenError && <p className="viewer-message" role="status">{fullscreenError}</p>}
    </div>
  </dialog>
}
