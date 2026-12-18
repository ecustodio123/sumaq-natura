import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const STORE_URL = '/tienda'
const isStore = window.location.pathname.replace(/\/$/, '') === STORE_URL
const Tienda = React.lazy(() => import('./Tienda.jsx'))
const WHATSAPP_NUMBER = '+51 997 686 671'
const WHATSAPP_MESSAGE = 'Hola, quisiera recibir más información sobre los productos de Sumaq Natura'
const WHATSAPP_URL = `https://wa.me/51997686671?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
const EMAIL = 'Sumaqnatura2@hotmail.com'
const ADDRESS = 'Av. Jardín Civil 169 J, San Juan de Miraflores, Lima'
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100063477376433'

const navigation = [
  ['Inicio', '/#inicio'],
  ['Productos', '/#productos'],
  ['Nosotros', '/#nosotros'],
  ['Contacto', '/#contacto'],
]

const categories = [
  { image: 'vitaminas', title: 'Vitaminas y minerales', description: 'Multivitamínicos, complejo B, vitamina C, vitamina E, zinc y calcio.' },
  { image: 'suplementos', title: 'Suplementos nutricionales', description: 'Colágeno hidrolizado, Omega 3 y otros suplementos para complementar la alimentación.' },
  { image: 'naturales', title: 'Productos naturales', description: 'Aceite de oliva, mezclas de ingredientes naturales e infusiones.' },
]

const products = [
  { image: 'colageno', title: 'Colágeno hidrolizado con camu camu — 300 g', description: 'Colágeno hidrolizado con camu camu en presentación de 300 g.' },
  { image: 'multivitaminas', title: 'Multivitaminas y minerales', description: 'Una opción que reúne vitaminas y minerales en una sola presentación.' },
  { image: 'complejo-b', title: 'Complejo B', description: 'Suplemento de vitaminas del grupo B.' },
  { image: 'omega-3', title: 'Omega 3 Fish Oil — 1000 mg', description: 'Suplemento de omega 3 a base de aceite de pescado.' },
  { image: 'aceite-oliva', title: 'Aceite de oliva — 250 ml', description: 'Aceite de oliva en presentación de 250 ml para tus preparaciones.' },
  { image: 'sumaq-greens', title: 'Sumaq Greens', description: 'Una opción de la selección Sumaq Natura para complementar tu rutina.' },
]

function Icon({ name, className }) {
  const shapes = {
    bag: <><path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></>,
    whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.6a8.5 8.5 0 1 1 16.1-4.2Z"/><path d="M9 8.1c-.4-.3-.8.1-1 .5-.8 1.6 1.5 4.4 3.1 5.4 1.2.8 2.8 1.3 3.6.4.3-.3.6-.8.3-1.1l-1.8-.9c-.3-.1-.4 0-.6.2l-.6.6a7.2 7.2 0 0 1-2.4-2.4l.6-.7c.2-.3-.6-1.9-.8-2h-.4Z"/></>,
    pin: <><path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    facebook: <path d="M15.5 21v-8h2.7l.4-3h-3.1V8c0-.9.4-1.5 1.6-1.5H19V3.8a20 20 0 0 0-2.5-.2c-2.6 0-4.3 1.6-4.3 4.4v2H9v3h3.2v8"/>,
    leaf: <><path d="M5 20c5.1-8.5 8.2-9.9 13-13M8 15C4 7 13 3 21 3c0 8-4 16-13 12Z"/><path d="M11 12v-3m2 1h4"/></>,
    bowl: <><path d="M3 12h18a9 9 0 0 1-18 0ZM8 21h8M12 12c0-5 3-8 7-9 0 4-2 8-7 9Zm0 0C8 12 6 9 5 6c4 0 6 2 7 6Z"/></>,
    sun: <><path d="M5 17a7 7 0 0 1 14 0M2 17h20M5 21h14M12 2v3M3.5 7l2 2m13 0 2-2"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
  }

  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>
}

function ExternalLink({ href, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="/#inicio" aria-label="Sumaq Natura, inicio" onClick={() => setMenuOpen(false)}>
          <img src="/logo.svg" width="200" height="56" alt="Sumaq Natura" />
        </a>
        <button className="menu-toggle" ref={toggleRef} type="button" onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-nav">
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={menuOpen ? 'nav is-open' : 'nav'} id="main-nav" aria-label="Navegación principal">
          <div className="nav-links">
            {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </div>
          <a className="button button-green header-cta" aria-current={isStore ? 'page' : undefined} href={STORE_URL} onClick={() => setMenuOpen(false)}>
            <Icon name="bag" /> Tienda virtual
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Nutrición · Naturaleza · Bienestar</p>
          <h1 id="hero-title">Naturaleza que <em>inspira bienestar.</em></h1>
          <p className="hero-description">Descubre nuestra selección de vitaminas, suplementos nutricionales y productos naturales para complementar tu alimentación y acompañarte en tu rutina diaria.</p>
          <div className="actions">
            <a className="button button-green" href={STORE_URL}>Explorar productos</a>
            <ExternalLink className="button button-outline" href={WHATSAPP_URL}><Icon name="whatsapp" /> Contáctanos por WhatsApp</ExternalLink>
          </div>
          <p className="hero-location"><Icon name="pin" /> San Juan de Miraflores, Lima</p>
        </div>
        <figure className="hero-media">
          <img src="/images/hero.webp" fetchPriority="high" width="1100" height="1375" alt="Bodegón ilustrativo de suplementos con ramas de olivo sobre piedra natural" />
          <figcaption>Imagen referencial</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Catalog() {
  return (
    <>
      <section className="section categories" id="productos" aria-labelledby="categories-title">
        <div className="wrap">
          <div className="intro centered">
            <p className="eyebrow">Nuestras categorías</p>
            <h2 id="categories-title">Nutrición que acompaña <em>tu día.</em></h2>
          </div>
          <div className="category-grid">
            {categories.map(({ image, title, description }) => (
              <article className="category" key={image}>
                <img src={`/images/${image}.webp`} width="768" height="512" loading="lazy" alt="" />
                <div className="category-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a className="text-link" href={STORE_URL} aria-label={`Ver categoría: ${title}`}>Ver categoría</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured" aria-labelledby="featured-title">
        <div className="wrap">
          <div className="intro featured-intro">
            <h2 id="featured-title">Productos <em>destacados.</em></h2>
            <p>Imágenes referenciales de la selección.</p>
          </div>
          <div className="product-grid">
            {products.map(({ image, title, description }) => (
              <article className="product" key={image}>
                <img src={`/images/${image}.webp`} width="512" height="512" loading="lazy" alt="" />
                <div className="product-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a className="text-link" href={STORE_URL} aria-label={`Ver en tienda: ${title}`}>Ver en tienda</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function About() {
  return (
    <section className="section about" id="nosotros" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <img src="/images/nosotros.webp" width="768" height="512" loading="lazy" alt="Una persona sirve agua en una mesa con hojas verdes y luz natural" />
        <div className="about-copy">
          <p className="eyebrow"><span /> Nosotros</p>
          <h2 id="about-title">El bienestar comienza con <em>pequeños hábitos.</em></h2>
          <p>En Sumaq Natura reunimos productos naturales, vitaminas y suplementos nutricionales para quienes buscan complementar su alimentación y construir una rutina orientada al bienestar.</p>
          <p>Nuestra propuesta combina nutrición y naturaleza en una selección de productos para diferentes estilos de vida.</p>
        </div>
      </div>
    </section>
  )
}

function Wellness() {
  return (
    <section className="section wellness" aria-labelledby="wellness-title">
      <div className="wrap">
        <div className="intro centered">
          <Icon name="leaf" className="heading-icon" />
          <h2 id="wellness-title">Bienestar en <em>tu día a día.</em></h2>
        </div>
        <ul className="wellness-grid">
          <li><Icon name="bowl" /><h3>Complementa tu alimentación.</h3></li>
          <li><Icon name="leaf" /><h3>Descubre ingredientes naturales.</h3></li>
          <li><Icon name="sun" /><h3>Construye hábitos saludables.</h3></li>
        </ul>
      </div>
    </section>
  )
}

function StoreBanner() {
  return (
    <section className="store" aria-labelledby="store-title">
      <div className="wrap store-grid">
        <div className="store-copy">
          <p className="eyebrow"><span /> Tienda virtual</p>
          <h2 id="store-title">Encuentra tu próximo <em>aliado de bienestar.</em></h2>
          <p>Explora nuestro catálogo y descubre nuestra selección de vitaminas, suplementos y productos naturales.</p>
          <a className="button button-cream" href={STORE_URL}><Icon name="bag" /> Visitar tienda virtual</a>
        </div>
        <img src="/images/suplementos.webp" width="768" height="512" loading="lazy" alt="Composición ilustrativa de frascos de suplementos sobre piedra" />
      </div>
    </section>
  )
}

const contactLinks = [
  { icon: 'whatsapp', label: 'WhatsApp', text: WHATSAPP_NUMBER, href: WHATSAPP_URL },
  { icon: 'mail', label: 'Correo', text: EMAIL, href: `mailto:${EMAIL}` },
  { icon: 'pin', label: 'Dirección', text: ADDRESS, href: MAPS_URL },
  { icon: 'facebook', label: 'Facebook', text: 'Sumaq Natura', href: FACEBOOK_URL },
]

function Contact() {
  return (
    <section className="section contact" id="contacto" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <p className="eyebrow"><span /> Contacto</p>
          <h2 id="contact-title">Conversemos.</h2>
          <p>Estamos en San Juan de Miraflores, Lima.</p>
          <ExternalLink className="button button-outline" href={MAPS_URL}><Icon name="pin" /> Ver ubicación en Google Maps</ExternalLink>
        </div>
        <address className="contact-list">
          {contactLinks.map(({ icon, label, text, href }) => (
            <div key={icon} className="contact-item">
              <Icon name={icon} />
              <div><p>{label}</p>{icon === 'mail' ? <a href={href}>{text}</a> : <ExternalLink href={href}>{text}</ExternalLink>}</div>
            </div>
          ))}
        </address>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="brand" href="/#inicio"><img src="/logo-claro.svg" width="200" height="56" alt="Sumaq Natura" /></a>
            <p>Vitaminas, suplementos nutricionales y productos naturales para acompañarte en tu rutina diaria.</p>
          </div>
          <nav aria-label="Navegación al pie de página">
            <h2>Explora</h2>
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a href={STORE_URL}>Tienda virtual</a>
          </nav>
          <address>
            <h2>Contacto</h2>
            <ExternalLink href={WHATSAPP_URL}>{WHATSAPP_NUMBER}</ExternalLink>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <ExternalLink href={MAPS_URL}>{ADDRESS}</ExternalLink>
            <ExternalLink href={FACEBOOK_URL}>Facebook</ExternalLink>
          </address>
        </div>
        <div className="footer-note">
          <span>Sumaq Natura</span>
          <small>Los suplementos nutricionales no sustituyen una alimentación equilibrada ni las recomendaciones de un profesional de la salud.</small>
        </div>
      </div>
    </footer>
  )
}

function App() {
  useEffect(() => {
    // On a direct visit the browser can resolve the fragment before React mounts.
    if (!isStore && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return (
    <div id="inicio">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        {isStore ? (
          <React.Suspense fallback={<p className="wrap section" role="status">Cargando tienda…</p>}>
            <Tienda />
          </React.Suspense>
        ) : (
          <>
            <Hero />
            <Catalog />
            <About />
            <Wellness />
            <StoreBanner />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      {!isStore && <ExternalLink className="whatsapp-float" href={WHATSAPP_URL} aria-label="Contáctanos por WhatsApp"><Icon name="whatsapp" /></ExternalLink>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
