import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './Certifications.css'

const certMeta = [
  {
    issuer: 'DataCamp',
    year: '2026',
    tags: ['Python', 'SQL', 'Data Scraping','Data Cleaning','Data processing'],
    url: 'https://www.datacamp.com/certificate/DEA0010958667546',
  },
  {
    issuer: 'Codecademy',
    year: '2025',
    tags: ['React', 'JavaScript', 'Frontend'],
    url: 'https://www.codecademy.com/profiles/java5461537199/certificates/af00e5032d0a68cc84879983f5d8333b',
  },
  {
    issuer: 'Coursera',
    year: '2025',
    tags: ['JavaScript', 'PHP', 'Web Development'],
    url: 'https://www.udemy.com/certificate/UC-4350742e-e6c7-4a54-bd83-949f30199ff0/',
  },
  {
    issuer: 'Nvidia Deep Learning Institute',
    year: '2026',
    tags: ['Deep Learning', 'Neural Networks', 'AI'],
    url: 'https://learn.nvidia.com/certificates?id=7fFz8tNuT2Kce74MEkc2ig',
  },
]

const Certifications = () => {
  const { t } = useLanguage()
  const [showAll, setShowAll] = useState(false)

  const certifications = t.certifications.items.map((item, idx) => ({
    ...item,
    ...certMeta[idx],
  }))
  const visibleCertifications = showAll ? certifications : certifications.slice(0, 2)

  return (
    <section id="certifications" className="section section-alt certifications">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>{t.certifications.title}</h2>
            <p>{t.certifications.subtitle}</p>
          </div>
          <button
            type="button"
            className="section-link"
            onClick={() => setShowAll(prev => !prev)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {showAll ? '−' : t.certifications.seeAll} <span>→</span>
          </button>
        </div>

        <div className="certifications__grid">
          {visibleCertifications.map((cert, index) => (
            <div 
              key={cert.title} 
              className="certifications__card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="certifications__card-header">
                <div className="certifications__icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="var(--primary)"/>
                    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="certifications__card-title">{cert.title}</h3>
                  <span className="certifications__card-issuer">
                    {cert.issuer} • {cert.year}
                  </span>
                </div>
              </div>
              <p className="certifications__card-description">{cert.description}</p>
              <div className="certifications__card-tags">
                {cert.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <a href={cert.url} className="certifications__card-link" target="_blank" rel="noopener noreferrer">
                {t.certifications.viewCert}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                </svg>
              </a>
            </div>
          ))}
        </div>

        {certifications.length > 2 && (
          <div className="certifications__cta">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowAll(prev => !prev)}
            >
              {showAll ? '−' : t.certifications.viewAllCerts} <span>→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Certifications
