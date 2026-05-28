import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Photography from './components/Photography'
import Cine from './components/Cine'
import Contact from './components/Contact'

export default function App() {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return undefined

    const elements = document.querySelectorAll('[data-reveal]')

    // Assign stagger delays to sibling data-reveal elements within the same parent
    const parentMap = new Map()
    elements.forEach((el) => {
      const parent = el.parentElement
      if (!parentMap.has(parent)) parentMap.set(parent, [])
      parentMap.get(parent).push(el)
    })
    parentMap.forEach((siblings) => {
      if (siblings.length > 1) {
        siblings.forEach((el, i) => {
          el.style.setProperty('--reveal-delay', `${Math.min(i * 60, 280)}ms`)
        })
      }
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <header>
        <Navbar />
      </header>
      <main id="main-content">
        <Hero />
        <Photography />
        <Cine />
        <Contact />
      </main>
    </>
  )
}
