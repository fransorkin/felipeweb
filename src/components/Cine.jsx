import { useState } from 'react'
import { cineProjects } from '../data/projects'
import './Cine.css'

export default function Cine() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const featuredProject = cineProjects.find((project) => project.video)

  return (
    <section id="cine" className="cine">
      <div className="container">
      <div className="section__header" data-reveal>
        <span className="section__label">02</span>
        <h2 className="section__title">Cine</h2>
        <p className="section__desc">
          Dirección de fotografía, foto fija y backstage con un ritmo visual más
          pausado. La sección prioriza lectura rápida y acceso directo a cada pieza.
        </p>
      </div>

      <div className="cine__list">
        {cineProjects.map((project, i) => (
          <a
            key={project.id}
            href={project.video || project.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="cine__item"
            aria-label={`${project.title}, ${project.role}. Abrir proyecto`}
            data-reveal
          >
            <div className="cine__number">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div className="cine__thumb">
              <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
            </div>
            <div className="cine__meta">
              <h3 className="cine__title">{project.title}</h3>
              {project.subtitle && (
                <p className="cine__subtitle">{project.subtitle}</p>
              )}
              <span className="cine__role">{project.role}</span>
            </div>
            <div className="cine__year">{project.year}</div>
            <div className="cine__arrow">→</div>
          </a>
        ))}
      </div>

      <div className="cine__featured" data-reveal>
        <p className="cine__featured-label">Trabajo destacado</p>
        <div className={`cine__video-wrap ${isVideoOpen ? 'cine__video-wrap--active' : ''}`}>
          {!isVideoOpen && featuredProject && (
            <button
              type="button"
              className="cine__video-poster"
              onClick={() => setIsVideoOpen(true)}
              aria-label={`Reproducir ${featuredProject.title}`}
            >
              <img
                src={featuredProject.image}
                alt={`Fotograma de vista previa de ${featuredProject.title}`}
                loading="lazy"
                decoding="async"
              />
              <span className="cine__play">
                <span className="cine__play-icon" aria-hidden="true">
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 1.5C0 0.671573 0.895431 0.173532 1.6 0.6L11.2 6.1C11.8944 6.52 11.8944 7.48 11.2 7.9L1.6 13.4C0.895431 13.8265 0 13.3284 0 12.5V1.5Z"/>
                  </svg>
                </span>
                <span className="cine__play-text">Ver extracto</span>
              </span>
            </button>
          )}

          {isVideoOpen && (
            <iframe
              src="https://www.youtube.com/embed/NPZ0g-AVc8U?autoplay=1&rel=0"
              title="Un Juan en Camino — Dirección de Fotografía"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          )}
        </div>
        <p className="cine__video-caption">
          <em>Un Juan en Camino</em> — Dirección de Fotografía, 2024
        </p>
      </div>
      </div>
    </section>
  )
}
