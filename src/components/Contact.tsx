import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './Contact.css'

const Contact = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
    if (!accessKey || accessKey === 'votre_access_key_ici') {
      setStatus('error')
      setErrorMessage('Clé Web3Forms manquante (VITE_WEB3FORMS_KEY).')
      return
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })

      const result = await response.json()
      if (result.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
        setErrorMessage(result.message || t.contact.form.error)
      }
    } catch (err) {
      setStatus('error')
      setErrorMessage(err instanceof Error ? err.message : t.contact.form.error)
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.subtitle}</p>
          </div>
        </div>

        <div className="contact__content">
          <div className="contact__info animate-slide-left">
            <h3>{t.contact.heading}</h3>
            <p>{t.contact.description}</p>
            
            <div className="contact__details">
              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__detail-label">{t.contact.emailLabel}</span>
                  <a href="mailto:ayoubelhanafi7@outlook.com">ayoubelhanafi7@outlook.com</a>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__detail-label">{t.contact.phoneLabel}</span>
                  <a href="tel:+212642976830">+212 642 97 68 30</a>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__detail-label">{t.contact.locationLabel}</span>
                  <span>{t.contact.locationValue}</span>
                </div>
              </div>
            </div>
          </div>

          <form className="contact__form animate-slide-right" onSubmit={handleSubmit}>
            <div className="contact__form-row">
              <div className="contact__form-group">
                <label htmlFor="contact-name">{t.contact.form.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder={t.contact.form.namePlaceholder}
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="contact-email">{t.contact.form.emailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder={t.contact.form.emailPlaceholder}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="contact__form-group">
              <label htmlFor="contact-subject">{t.contact.form.subjectLabel}</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder={t.contact.form.subjectPlaceholder}
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact__form-group">
              <label htmlFor="contact-message">{t.contact.form.messageLabel}</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder={t.contact.form.messagePlaceholder}
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-primary contact__submit" disabled={status === 'sending'}>
              {status === 'sending' ? t.contact.form.sending : t.contact.form.submit}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
            {status === 'success' && (
              <p className="contact__status contact__status--success">{t.contact.form.success}</p>
            )}
            {status === 'error' && (
              <p className="contact__status contact__status--error">
                {errorMessage || t.contact.form.error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
