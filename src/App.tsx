import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { SoundExplorer } from './components/SoundExplorer'
import { CircuitArchitecture } from './components/CircuitArchitecture'
import { FilterExplorer } from './components/FilterExplorer'
import { Documentation, NextPhases, ProjectEvidence } from './components/ProjectEvidence'
import { Icon } from './components/Icon'
import { useSectionReveal } from './hooks/useSectionReveal'
import './App.css'

function App() {
  useSectionReveal()
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Navigation />
    <main id="contenido">
      <Hero />
      <SoundExplorer />
      <CircuitArchitecture />
      <FilterExplorer />
      <ProjectEvidence />
      <NextPhases />
      <Documentation />
    </main>
    <footer className="site-footer page-width"><a className="footer-brand" href="#inicio"><Icon name="wave" /> selectivo.</a><p>Santiago Roberto Saiz<span>Universidad Nacional de Colombia · Sede Medellín</span></p><a href="https://github.com/santiago-851/detector-acustico-selectivo" target="_blank" rel="noreferrer">Código del proyecto <Icon name="github" width="17" height="17" /></a></footer>
  </>
}

export default App
