import { useEffect } from 'react'

/** Aparición discreta, una sola vez por sección; el contenido siempre permanece legible. */
export function useSectionReveal() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section:not(#inicio)'))
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | undefined
    const setup = () => {
      observer?.disconnect()
      for (const section of sections) section.removeAttribute('data-entrance')
      if (motion.matches) return
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-entrance', 'visible')
          observer?.unobserve(entry.target)
        }
      }, { threshold: 0.06 })
      for (const section of sections) {
        if (section.getBoundingClientRect().top > window.innerHeight) section.dataset.entrance = 'pending'
        observer.observe(section)
      }
    }
    setup()
    motion.addEventListener('change', setup)
    return () => {
      observer?.disconnect()
      motion.removeEventListener('change', setup)
      for (const section of sections) section.removeAttribute('data-entrance')
    }
  }, [])
}
