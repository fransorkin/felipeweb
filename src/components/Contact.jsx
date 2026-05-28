import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__inner">
          <div className="section__header" data-reveal>
            <span className="section__label">03</span>
            <h2 className="section__title">Contacto</h2>
            <p className="section__desc">
              Disponible para proyectos freelance y posiciones full-time.<br />
              Fotografía, dirección de fotografía y edición de video.
            </p>
          </div>

          <div className="contact__content" data-reveal>
            <div className="contact__info">
              <div className="contact__item">
                <span className="contact__label">Email</span>
                <a href="mailto:pipe.paladini@gmail.com" className="contact__value">
                  pipe.paladini@gmail.com
                </a>
              </div>
              <div className="contact__item">
                <span className="contact__label">Ubicación</span>
                <span className="contact__value contact__value--plain">
                  Barcelona, España
                </span>
              </div>
              <div className="contact__item">
                <span className="contact__label">Disponibilidad</span>
                <span className="contact__value contact__value--plain contact__available">
                  <span className="contact__dot" aria-hidden="true" />
                  Disponible
                </span>
              </div>
            </div>

            <div className="contact__links">
              <a
                href="http://linkedin.com/in/felipe-paladini-a99365218/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social"
                aria-label="Perfil de LinkedIn de Felipe Paladini"
              >
                <span>LinkedIn</span>
                <span className="contact__arrow">↗</span>
              </a>
              <a
                href="https://www.behance.net/felipepaladinip"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social"
                aria-label="Portfolio de Felipe Paladini en Behance"
              >
                <span>Behance</span>
                <span className="contact__arrow">↗</span>
              </a>
            </div>
          </div>
        </div>

        <footer className="footer">
          <span>© 2025 Felipe Paladini Passadore</span>
          <span>Barcelona — Argentina</span>
        </footer>
      </div>
    </section>
  )
}
