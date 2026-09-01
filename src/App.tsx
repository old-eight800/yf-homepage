import { useEffect, useState } from 'react'
import { galleryImages, navHrefs } from './data'
import { useI18n } from './i18n'

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

function useReveal(locale: string) {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    nodes.forEach((node) => node.classList.remove('is-visible'))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px 12% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [locale])
}

export default function App() {
  const { locale, t, setLocale } = useI18n()
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  useReveal(locale)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navLinks = [
    { href: navHrefs.gallery, label: t.nav.gallery },
    { href: navHrefs.about, label: t.nav.about },
    { href: navHrefs.capabilities, label: t.nav.capabilities },
    { href: navHrefs.contact, label: t.nav.contact },
  ]

  const langSwitch = (
    <div className="lang-switch" role="group" aria-label={t.lang.switchTo}>
      <button
        type="button"
        className={locale === 'zh' ? 'is-active' : undefined}
        aria-pressed={locale === 'zh'}
        onClick={() => setLocale('zh')}
      >
        {t.lang.zh}
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={locale === 'en' ? 'is-active' : undefined}
        aria-pressed={locale === 'en'}
        onClick={() => setLocale('en')}
      >
        {t.lang.en}
      </button>
    </div>
  )

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={t.brand.name}>
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-cn">{t.brand.shortName}</span>
              <span className="brand-en">{t.brand.enName}</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label={t.nav.mainAria}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-tools">
            {langSwitch}
          </div>

          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>

        <div
          id="mobile-nav"
          className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </header>

      <main id="top" key={locale}>
        <section className="hero">
          <div className="hero-content">
            <p className="hero-brand">{t.brand.name}</p>
            <h1>{t.hero.tagline}</h1>
            <p className="hero-lead">{t.hero.description}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#gallery">
                {t.hero.browseGallery}
              </a>
              <a className="btn btn-ghost" href="#contact">
                {t.hero.contactUs}
              </a>
            </div>
          </div>
        </section>

        <section id="gallery" className="section gallery">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.gallery.eyebrow}</p>
            <h2>{t.gallery.title}</h2>
            <p className="section-desc">{t.gallery.desc}</p>
          </div>

          <div className="gallery-grid">
            {galleryImages.map((item, index) => {
              const copy = t.gallery.items[item.id]
              return (
                <article
                  key={item.id}
                  className="gallery-item"
                  data-reveal
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <div className="gallery-image">
                    <img src={item.image} alt={copy.title} loading="lazy" />
                  </div>
                  <div className="gallery-meta">
                    <h3>{copy.title}</h3>
                    <p>{copy.caption}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="about" className="section about">
          <div className="about-layout" data-reveal>
            <div className="about-copy">
              <p className="eyebrow">{t.about.eyebrow}</p>
              <h2>{t.about.title}</h2>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <aside className="about-panel" aria-label={t.about.panelAria}>
              <div>
                <span className="stat-label">{t.about.positioning}</span>
                <strong>{t.about.positioningValue}</strong>
              </div>
              <div>
                <span className="stat-label">{t.about.service}</span>
                <strong>{t.about.serviceValue}</strong>
              </div>
              <div>
                <span className="stat-label">{t.about.location}</span>
                <strong>{t.about.locationValue}</strong>
              </div>
            </aside>
          </div>
        </section>

        <section id="capabilities" className="section capabilities">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.capabilities.eyebrow}</p>
            <h2>{t.capabilities.title}</h2>
            <p className="section-desc">{t.capabilities.desc}</p>
          </div>

          <div className="capability-list">
            {t.capabilities.items.map((item, index) => (
              <article
                key={item.title}
                className="capability-item"
                data-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="capability-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact-panel" data-reveal>
            <div>
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h2>{t.contact.title}</h2>
              <p className="section-desc">{t.contact.note}</p>
            </div>
            <div className="contact-details">
              <a href={`tel:${t.contact.phoneValue.replace(/-/g, '')}`}>
                <span>{t.contact.phone}</span>
                <strong>{t.contact.phoneValue}</strong>
              </a>
              <a href={`mailto:${t.contact.emailValue}`}>
                <span>{t.contact.email}</span>
                <strong>{t.contact.emailValue}</strong>
              </a>
              <div>
                <span>{t.contact.region}</span>
                <strong>{t.contact.city}</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true" />
            <div>
              <strong>{t.brand.name}</strong>
              <p>{t.brand.enName}</p>
            </div>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} {t.brand.name}. {t.footer.rights}
          </p>
        </div>
      </footer>
    </>
  )
}
