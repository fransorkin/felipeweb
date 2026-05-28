import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content" data-reveal>
          <p className="hero__eyebrow">Fotógrafo y director de fotografía</p>
          <p className="hero__location">Barcelona · Argentina</p>
          <h1 className="hero__name">Felipe Paladini</h1>
          <p className="hero__intro">
            Retratos, fotografía documental y proyectos audiovisuales con una mirada
            sobria, cinematográfica y centrada en la atmósfera.
          </p>
          <div className="hero__cta">
            <a href="#photography" className="hero__btn">Ver portfolio</a>
            <a href="#contact" className="hero__btn hero__btn--outline">Contacto</a>
          </div>
        </div>

        <figure className="hero__media" data-reveal>
          <div className="hero__image-frame">
            <img
              src="/edimburgo/16.jpg"
              alt="Retrato de personaje en Edimburgo fotografiado por Felipe Paladini"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <figcaption className="hero__caption">
            Selección reciente de retrato analógico y fotografía callejera.
          </figcaption>
        </figure>
      </div>
      <div className="hero__meta container" data-reveal>
        <div className="hero__meta-item">
          <span>Práctica</span>
          <strong>Fotografía editorial, retrato y cine</strong>
        </div>
        <div className="hero__meta-item">
          <span>Reconocimiento</span>
          <strong>Selecciones en PhotoVogue y proyectos en Behance</strong>
        </div>
      </div>
    </section>
  )
}
