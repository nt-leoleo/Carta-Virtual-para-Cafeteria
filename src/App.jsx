import { useEffect, useRef, useState } from 'react'
import './App.css'
import { menuSections } from './menuData'

const greetingSequence = ['es', 'pt', 'en', 'fr']
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80'
const landingServices = [
  {
    icon: 'wifi',
    title: 'WiFi de alta velocidad',
    detail: 'Conexion estable para trabajar o estudiar sin cortes.',
  },
  {
    icon: 'speed',
    title: 'Servicio rapido',
    detail: 'Pedidos listos en minutos en horas de alta demanda.',
  },
  {
    icon: 'bag',
    title: 'Take away express',
    detail: 'Retiro agil en barra para seguir tu dia sin espera.',
  },
  {
    icon: 'space',
    title: 'Espacio comodo',
    detail: 'Ambiente calido, mesas amplias y enchufes disponibles.',
  },
  {
    icon: 'payment',
    title: 'Metodos de pago',
    detail: 'Efectivo, debito, credito y pagos con QR.',
  },
  {
    icon: 'clock',
    title: 'Horario extendido',
    detail: 'Abierto todos los dias de 7:00 a 21:00 HS.',
  },
]

const getGreetingByHour = (hour, language) => {
  if (language === 'pt') {
    if (hour < 12) return 'Bom dia'
    if (hour < 19) return 'Boa tarde'
    return 'Boa noite'
  }

  if (language === 'en') {
    if (hour < 12) return 'Good morning'
    if (hour < 19) return 'Good afternoon'
    return 'Good evening'
  }

  if (language === 'fr') {
    if (hour < 12) return 'Bonjour'
    if (hour < 19) return 'Bon apres-midi'
    return 'Bonsoir'
  }

  if (hour < 12) return 'Buenos dias'
  if (hour < 19) return 'Buenas tardes'
  return 'Buenas noches'
}

function ThemeControl({ isDarkMode, currentTimeText, onToggleTheme }) {
  return (
    <div className="theme-control">
      <button
        type="button"
        className={`theme-switch ${isDarkMode ? 'is-dark' : ''}`}
        onClick={onToggleTheme}
        role="switch"
        aria-checked={isDarkMode}
        aria-label="Cambiar tema claro u oscuro"
      >
        <span className="theme-switch-track" aria-hidden="true">
          <span className="theme-switch-thumb" />
        </span>
        <span className="theme-switch-text">
          {isDarkMode ? 'Modo nocturno' : 'Modo claro'}
        </span>
      </button>
      <p className="current-time">{currentTimeText}</p>
    </div>
  )
}

function ServiceIcon({ icon }) {
  if (icon === 'wifi') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M2.5 8.5C8.4 3.5 15.6 3.5 21.5 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M5.5 12.2C9.3 9.1 14.7 9.1 18.5 12.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8.8 15.8C10.7 14.3 13.3 14.3 15.2 15.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="19.2" r="1.3" fill="currentColor" />
      </svg>
    )
  }

  if (icon === 'speed') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4.5 16.5H9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M2.8 12.5H8.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M4.5 8.5H10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="14.2" cy="13.2" r="6.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M14.2 13.2L17.6 10.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (icon === 'bag') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5.5 9.5H18.5L17.5 20H6.5L5.5 9.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 9.5V8.2C9 6.5 10.3 5.2 12 5.2C13.7 5.2 15 6.5 15 8.2V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (icon === 'space') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.8" y="10.5" width="16.4" height="6.8" rx="1.6" stroke="currentColor" strokeWidth="1.8" />
        <path d="M6.2 10.5V8.4C6.2 7.5 6.9 6.8 7.8 6.8H9.5C10.4 6.8 11.1 7.5 11.1 8.4V10.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12.9 10.5V8.4C12.9 7.5 13.6 6.8 14.5 6.8H16.2C17.1 6.8 17.8 7.5 17.8 8.4V10.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    )
  }

  if (icon === 'payment') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="6.5" width="17" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3.5 10.2H20.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.2 14.2H11.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12.2" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8.4V12.5L14.7 14.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    window.location.pathname === '/menu' ? '/menu' : '/',
  )
  const [now, setNow] = useState(() => new Date())
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [activeFilter, setActiveFilter] = useState(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [manualTheme, setManualTheme] = useState(null)
  const [typedGreeting, setTypedGreeting] = useState('')
  const [greetingLanguageIndex, setGreetingLanguageIndex] = useState(0)
  const filterNavRef = useRef(null)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname === '/menu' ? '/menu' : '/')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (!selectedProduct) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProduct(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProduct])

  useEffect(() => {
    const clockInterval = setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => clearInterval(clockInterval)
  }, [])

  useEffect(() => {
    const sequenceInterval = setInterval(() => {
      setGreetingLanguageIndex(
        (currentIndex) => (currentIndex + 1) % greetingSequence.length,
      )
    }, 5000)

    return () => clearInterval(sequenceInterval)
  }, [])

  useEffect(() => {
    const navElement = filterNavRef.current
    if (!navElement) return

    const updateScrollState = () => {
      const maxScrollLeft = navElement.scrollWidth - navElement.clientWidth
      setCanScrollLeft(navElement.scrollLeft > 4)
      setCanScrollRight(navElement.scrollLeft < maxScrollLeft - 4)
    }

    updateScrollState()
    navElement.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      navElement.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [activeFilter, currentPath])

  const hour = now.getHours()
  const currentGreetingLanguage = greetingSequence[greetingLanguageIndex]
  const greeting = getGreetingByHour(hour, currentGreetingLanguage)
  const isNightByHour = hour >= 19 || hour < 7
  const isDarkMode = manualTheme === null ? isNightByHour : manualTheme

  useEffect(() => {
    setTypedGreeting('')
    let charIndex = 0
    const typeInterval = setInterval(() => {
      charIndex += 1
      setTypedGreeting(greeting.slice(0, charIndex))
      if (charIndex >= greeting.length) {
        clearInterval(typeInterval)
      }
    }, 85)

    return () => clearInterval(typeInterval)
  }, [greeting])

  useEffect(() => {
    document.body.dataset.theme = isDarkMode ? 'dark' : 'light'
  }, [isDarkMode])

  const scrollFilters = (direction) => {
    const navElement = filterNavRef.current
    if (!navElement) return

    navElement.scrollBy({
      left: direction * 220,
      behavior: 'smooth',
    })
  }

  const visibleSections = activeFilter
    ? menuSections.filter((section) => section.id === activeFilter)
    : menuSections

  const currentTimeText = `${now.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  })} HS`

  const navigateTo = (path) => {
    if (path === currentPath) return
    window.history.pushState({}, '', path)
    setCurrentPath(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleTheme = () => {
    setManualTheme((current) => (current === null ? !isNightByHour : !current))
  }

  if (currentPath !== '/menu') {
    return (
      <div className="landing-page">
        <header className="landing-hero">
          <div className="header-top-row">
            <div>
              <p className="eyebrow">Pagina Principal</p>
              <p className="time-greeting" aria-live="polite">
                {typedGreeting}
                <span className="typing-cursor" aria-hidden="true">
                  |
                </span>
              </p>
              <h1 className="brand-name">Cafeteria Central</h1>
            </div>

            <ThemeControl
              isDarkMode={isDarkMode}
              currentTimeText={currentTimeText}
              onToggleTheme={toggleTheme}
            />
          </div>

          <p className="intro">
            Cafe de especialidad, panaderia fresca y un espacio calido para
            compartir.
          </p>

          <div className="landing-hero-image-wrap">
            <img
              className="landing-hero-image"
              src={HERO_IMAGE}
              alt="Interior de Cafeteria Central"
              loading="eager"
            />
          </div>

          <p className="landing-address">Av. Corrientes 1450, CABA</p>

          <div className="header-meta">
            <span>Lun-Dom 7:00 a 21:00</span>
            <span>Wifi gratis</span>
            <span>Take away</span>
          </div>

          <div className="landing-cta-row">
            <button
              type="button"
              className="menu-cta-btn"
              onClick={() => navigateTo('/menu')}
            >
              Menu de comidas
            </button>
          </div>
        </header>

        <section className="landing-services" aria-label="Servicios de la cafeteria">
          <p className="services-eyebrow">Servicios</p>
          <div className="landing-services-grid">
            {landingServices.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-card-icon" aria-hidden="true">
                  <ServiceIcon icon={service.icon} />
                </div>
                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="menu-page">
      <header className="menu-header">
        <div className="header-top-row">
          <div>
            <p className="eyebrow">Carta Virtual</p>
            <p className="time-greeting" aria-live="polite">
              {typedGreeting}
              <span className="typing-cursor" aria-hidden="true">
                |
              </span>
            </p>
            <h1 className="brand-name">Cafeteria Central</h1>
          </div>

          <ThemeControl
            isDarkMode={isDarkMode}
            currentTimeText={currentTimeText}
            onToggleTheme={toggleTheme}
          />
        </div>
        <p className="intro">
          Cafe de especialidad, panaderia fresca y opciones para todo momento.
          Precios en USD.
        </p>
        <div className="header-meta">
          <span>Lun-Dom 7:00 a 21:00</span>
          <span>Wifi gratis</span>
          <span>Take away</span>
        </div>
      </header>

      <div className="section-nav-shell">
        <button
          type="button"
          className="nav-arrow left"
          aria-label="Ver filtros anteriores"
          onClick={() => scrollFilters(-1)}
          disabled={!canScrollLeft}
        >
          &#x2039;
        </button>

        <nav
          className="section-nav"
          aria-label="Categorias de la carta"
          ref={filterNavRef}
        >
          {menuSections.map((section) => (
            <button
              key={section.id}
              type="button"
              className={`filter-pill ${activeFilter === section.id ? 'active' : ''}`}
              onClick={() =>
                setActiveFilter((currentFilter) =>
                  currentFilter === section.id ? null : section.id,
                )
              }
              aria-pressed={activeFilter === section.id}
            >
              {section.title}
            </button>
          ))}

          {activeFilter ? (
            <button
              type="button"
              className="clear-filter-btn"
              onClick={() => setActiveFilter(null)}
              aria-label="Quitar filtro"
            >
              &times;
            </button>
          ) : null}
        </nav>

        <button
          type="button"
          className="nav-arrow right"
          aria-label="Ver filtros siguientes"
          onClick={() => scrollFilters(1)}
          disabled={!canScrollRight}
        >
          &#x203A;
        </button>
      </div>

      <main className="sections-wrapper">
        {visibleSections.map((section) => (
          <section
            id={section.id}
            className={`menu-section ${activeFilter ? 'is-filtered-in' : ''}`}
            key={`${section.id}-${activeFilter ? 'filtered' : 'all'}`}
          >
            <div className="section-heading">
              <h2>{section.title}</h2>
              <p>{section.note}</p>
            </div>

            <div className="items-grid">
              {section.items.map((item) => (
                <button
                  className="menu-item"
                  key={item.name}
                  type="button"
                  onClick={() =>
                    setSelectedProduct({
                      ...item,
                      sectionTitle: section.title,
                    })
                  }
                >
                  <div className="item-image-wrap">
                    {item.image ? (
                      <img
                        className="item-image"
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                      />
                    ) : (
                      <div className="item-image placeholder" aria-hidden="true">
                        Imagen del producto
                      </div>
                    )}
                  </div>
                  <div className="item-title-row">
                    <h3>{item.name}</h3>
                    <p className="price">{item.price}</p>
                  </div>
                  <p className="description">{item.description}</p>
                  <div className="item-footer">
                    {item.details ? <span className="details">{item.details}</span> : <span />}
                    {item.tag ? <span className="tag">{item.tag}</span> : null}
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </main>

      {activeFilter ? (
        <div className="show-all-wrap">
          <button
            type="button"
            className="show-all-btn"
            onClick={() => setActiveFilter(null)}
          >
            <span className="show-all-label">mostrar todo</span>
            <span className="show-all-arrow" aria-hidden="true">
              &#8595;
            </span>
          </button>
        </div>
      ) : null}

      {selectedProduct ? (
        <div
          className="product-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de ${selectedProduct.name}`}
          onClick={() => setSelectedProduct(null)}
        >
          <article className="product-modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="modal-close"
              type="button"
              aria-label="Cerrar detalle"
              onClick={() => setSelectedProduct(null)}
            >
              &times;
            </button>

            <div className="modal-image-wrap">
              {selectedProduct.image ? (
                <img
                  className="modal-image"
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                />
              ) : (
                <div className="modal-image placeholder" aria-hidden="true">
                  Imagen del producto
                </div>
              )}
            </div>

            <p className="modal-section">{selectedProduct.sectionTitle}</p>
            <h3>{selectedProduct.name}</h3>
            <p className="modal-description">{selectedProduct.description}</p>

            <div className="modal-meta">
              <p>
                <strong>Precio:</strong> {selectedProduct.price}
              </p>
              <p>
                <strong>Tamano:</strong>{' '}
                {selectedProduct.details ? selectedProduct.details : 'Segun disponibilidad'}
              </p>
              <p>
                <strong>Etiqueta:</strong>{' '}
                {selectedProduct.tag ? selectedProduct.tag : 'Sin etiqueta especial'}
              </p>
            </div>
          </article>
        </div>
      ) : null}
    </div>
  )
}

export default App
