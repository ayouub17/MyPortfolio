import { useLanguage } from '../context/LanguageContext'
import './Hero.css'

const Hero = () => {
  const { t } = useLanguage()

  return (
    <section id="accueil" className="hero">
      <div className="container hero__container">
        <div className="hero__content animate-slide-left">
          <h1 className="hero__name">Ayoub ELHANAFI</h1>
          <p className="hero__description">
            {t.hero.description}
          </p>
          <div className="hero__actions">
            <a href="#projets" className="btn-primary">
              {t.hero.viewProjects}
            </a>
            <a
              href="/CV_Ayoub_ELHANAFI.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              {t.hero.viewCv}
            </a>
          </div>
        </div>
        <div className="hero__image-wrapper animate-slide-right">
          <div className="hero__image-frame">
            <img src="/profile.jpeg" alt="Ayoub ELHANAFI" className="hero__image" />
          </div>
          <div className="hero__badge">
            <span className="hero__badge-title">{t.hero.availableFor}</span>
            <span className="hero__badge-text">{t.hero.availableText}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
