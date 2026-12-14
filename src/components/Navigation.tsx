import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

const links = [
  ['inicio', 'Inicio'], ['fundamentos', 'Fundamentos'], ['circuito', 'Circuito'],
  ['laboratorio', 'Laboratorio'], ['resultados', 'Resultados'], ['documentacion', 'Documentación'],
] as const

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-15% 0px -65% 0px' })
    for (const [id] of links) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const onResize = () => { if (window.innerWidth > 1100) setOpen(false) }
    document.addEventListener('keydown', onEscape)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onEscape)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return <header className="site-header">
    <div className="header-inner">
      <a className="brand" href="#inicio" aria-label="Selectivo, ir al inicio" onClick={() => setOpen(false)}>
        <span className="brand-symbol"><Icon name="wave" width="32" height="32" /></span>
        <span>selectivo<span className="brand-period">.</span><small>Ingeniería Física</small></span>
      </a>
      <nav id="main-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Navegación principal">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => { setOpen(false); setActive(id) }}>{label}</a>)}
        <a className="mobile-repository" href="https://github.com/santiago-851/detector-acustico-selectivo" target="_blank" rel="noreferrer">Repositorio de GitHub <Icon name="github" /></a>
      </nav>
      <a className="repository-link" href="https://github.com/santiago-851/detector-acustico-selectivo" target="_blank" rel="noreferrer" aria-label="Abrir repositorio de GitHub en otra pestaña"><Icon name="github" /><span>GitHub</span></a>
      <button ref={toggle} className="menu-toggle icon-button" type="button" aria-label={open ? 'Cerrar navegación' : 'Abrir navegación'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
    </div>
  </header>
}
