import { photographyProjects } from '../data/projects'
import './Photography.css'

export default function Photography() {
  return (
    <section id="photography" className="photography">
      <div className="container">
        <div className="section__header" data-reveal>
          <span className="section__label">01</span>
          <h2 className="section__title">Fotografía</h2>
          <p className="section__desc">
            Una selección de retratos, calle y proyectos editoriales pensados para
            leerse con calma. Cada serie mantiene aire propio y una presentación limpia.
          </p>
        </div>

        <div className="photo__grid">
          {photographyProjects.map((project, i) => {
            const isFeatured = i === 0
            const Tag = project.behance ? 'a' : 'div'
            const linkProps = project.behance
              ? { href: project.behance, target: '_blank', rel: 'noopener noreferrer' }
              : {}

            return (
              <Tag
                key={project.id}
                {...linkProps}
                className={`photo__item${isFeatured ? ' photo__item--featured' : ''}${!project.behance ? ' photo__item--local' : ''}`}
                aria-label={project.behance ? `${project.title}, ${project.year}. Abrir proyecto en Behance` : `${project.title}, ${project.year}`}
                data-reveal
              >
                <div className="photo__img-wrap">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <div className="photo__overlay" />
                  {project.behance && (
                    <span className="photo__link-hint" aria-hidden="true">↗</span>
                  )}
                </div>
                <div className="photo__info">
                  <div>
                    <span className="photo__title">{project.title}</span>
                    {project.subtitle && (
                      <span className="photo__subtitle">{project.subtitle}</span>
                    )}
                  </div>
                  <span className="photo__year">{project.year}</span>
                </div>
              </Tag>
            )
          })}
        </div>

        <div className="section__more" data-reveal>
          <a
            href="https://www.behance.net/felipepaladinip"
            target="_blank"
            rel="noopener noreferrer"
            className="section__link"
          >
            Ver archivo completo en Behance
          </a>
        </div>
      </div>
    </section>
  )
}
