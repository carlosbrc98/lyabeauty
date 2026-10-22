import { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Star,
  X,
} from 'lucide-react';

const serviceCategories = [
  { id: 'todos', label: 'Todo' },
  { id: 'cabello', label: 'Cabello' },
  { id: 'color', label: 'Color' },
  { id: 'rituales', label: 'Rituales' },
];

const services = [
  { name: 'Corte & styling', category: 'cabello', description: 'Cortes que caen perfecto, brushing y styling para salir sintiéndote increíble.', price: 'Desde $35' },
  { name: 'Color & balayage', category: 'color', description: 'Color personalizado que ilumina tu rostro y se adapta a tu estilo.', price: 'Desde $95' },
  { name: 'Alisado', category: 'cabello', description: 'Tratamientos de alisado y cuidado para un cabello suave, brillante y manejable.', price: 'Desde $120' },
  { name: 'Beauty rituals', category: 'rituales', description: 'Manicure, pedicure y detalles de belleza para completar tu momento.', price: 'Desde $25' },
];

const galleryCategories = [
  { id: 'todos', label: 'Todo' },
  { id: 'salon', label: 'El salón' },
  { id: 'entrada', label: 'La entrada' },
];

const gallery = [
  { src: '/assets/images/unnamed.webp', alt: 'Estación de belleza con espejos iluminados', label: 'El espacio', category: 'salon' },
  { src: '/assets/images/unnamed_(1).webp', alt: 'Espejo iluminado del salón', label: 'Los detalles', category: 'salon' },
  { src: '/assets/images/unnamed_(2).webp', alt: 'Entrada de L Y A Beauty', label: 'Bienvenida', category: 'entrada' },
];

const matchesCategory = (itemCategory: string, activeCategory: string) => activeCategory === 'todos' || itemCategory === activeCategory;

const countByCategory = <T extends { category: string }>(items: T[], categoryId: string) => (categoryId === 'todos' ? items.length : items.filter((item) => item.category === categoryId).length);

const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=4800+W+Flagler+St+%23108+Coral+Gables+FL+33134';

function Stars({ size = 14 }: { size?: number }) {
  return (
    <div className="stars" role="img" aria-label="5 de 5 estrellas">
      {[0, 1, 2, 3, 4].map((index) => <Star key={index} size={size} fill="currentColor" aria-hidden="true" />)}
    </div>
  );
}

function GoogleGlyph({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#ea4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285f4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#fbbc05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34a853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.16 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function TikTokGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M16.6 5.82A5.4 5.4 0 0 1 15.3 2.5h-3.2v12.2a2.7 2.7 0 1 1-2.7-2.7c.24 0 .47.03.69.09V8.8a5.94 5.94 0 0 0-.69-.04 5.9 5.9 0 1 0 5.9 5.9V8.83a8.63 8.63 0 0 0 4.48 1.25V6.9a5.38 5.38 0 0 1-3.18-1.08z" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceCategory, setServiceCategory] = useState('todos');
  const [galleryCategory, setGalleryCategory] = useState('todos');

  const closeMenu = () => setMenuOpen(false);

  const visibleServices = services.filter((service) => matchesCategory(service.category, serviceCategory));
  const visibleGallery = gallery
    .map((image, index) => ({ image, index }))
    .filter(({ image }) => matchesCategory(image.category, galleryCategory));

  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="L Y A Beauty inicio">
          <span className="brand-mark">L Y A</span>
          <span className="brand-subtitle">BEAUTY STUDIO</span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          <a href="#servicios" onClick={closeMenu}>Servicios</a>
          <a href="#historia" onClick={closeMenu}>Nuestra esencia</a>
          <a href="#galeria" onClick={closeMenu}>El espacio</a>
          <a href="#visitanos" onClick={closeMenu}>Visítanos</a>
        </nav>

        <div className="header-actions">
          <a className="language" href="#inicio" aria-label="Cambiar idioma a inglés">EN <ChevronDown size={14} /></a>
          <a className="header-booking" href="tel:+17864144048">Reservar cita <ArrowRight size={16} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> Coral Gables · Miami</div>
          <h1>Tu belleza,<br /><em>a tu manera.</em></h1>
          <p className="hero-description">Un espacio para verte, sentirte y salir siendo más tú. Belleza honesta, manos expertas y un ratito solo para ti.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="tel:+17864144048">Reserva tu momento <ArrowRight size={17} /></a>
            <a className="text-link" href="#servicios">Conoce nuestros servicios <ArrowRight size={16} /></a>
          </div>
          <div className="hero-note"><div className="stars"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div></div>
        </div>
        <div className="hero-image-wrap">
          <img src="/assets/images/unnamed_(2).webp" alt="Interior de L Y A Beauty" className="hero-image" />
          <div className="hero-image-caption"><span>Desde 2018</span><span className="caption-dot" /><span>Coral Gables</span></div>
          <div className="hero-stamp"><Sparkles size={22} /><span>BEAUTY<br />IS A RITUAL</span></div>
        </div>
        <div className="scroll-cue"><span>Scroll to explore</span><span className="scroll-line" /></div>
      </section>

      <section className="intro-section" id="historia">
        <div className="section-kicker">01 / La esencia</div>
        <div className="intro-content">
          <h2>Más que un salón.<br /><em>Tu lugar feliz.</em></h2>
          <div className="intro-text"><p>En L Y A Beauty creemos que arreglarte no es vanidad. Es una forma de volver a ti, de regalarte tiempo y de recordar lo bien que se siente salir al mundo con confianza.</p><a className="text-link" href="#visitanos">Conoce nuestra historia <ArrowRight size={16} /></a></div>
        </div>
        <div className="intro-quote"><span className="quote-mark">“</span><p>Cuidar tu cabello no es vanidad: es una forma de volver a ti.</p><span className="quote-author">— L Y A Beauty</span></div>
      </section>

      <section className="reviews-section" id="resenas">
        <div className="reviews-heading">
          <div>
            <div className="section-kicker">Opiniones reales</div>
            <h2>Lo dicen ellas.<br /><em>Y ellos también.</em></h2>
          </div>
          <div className="reviews-summary">
            <Stars size={15} />
            <strong>5.0</strong>
            <span>Reseñas de Google de nuestras clientas y clientes de Coral Gables, más los videos que más se ven en TikTok.</span>
            <a className="text-link" href={googleMapsUrl} target="_blank" rel="noreferrer">Leer todas las reseñas <ArrowRight size={16} /></a>
          </div>
        </div>

        <div className="reviews-grid">
          <article className="reviews-card">
            <header className="reviews-card-head">
              <span className="reviews-badge reviews-badge-google"><GoogleGlyph size={20} /></span>
              <div className="reviews-card-title">
                <strong>Google Reviews</strong>
                <div className="reviews-meta"><Stars size={11} /> 5.0 · Coral Gables</div>
              </div>
            </header>
            <div className="reviews-embed">
              <div className="elfsight-app-dc2bb9ad-7981-484f-ab0f-d4d784a31339" data-elfsight-app-lazy></div>
            </div>
            <footer className="reviews-card-foot">
              <span>Gracias por cada palabra</span>
              <a href={googleMapsUrl} target="_blank" rel="noreferrer">Ver en Google <ArrowRight size={14} /></a>
            </footer>
          </article>

          <article className="reviews-card">
            <header className="reviews-card-head">
              <span className="reviews-badge reviews-badge-tiktok"><TikTokGlyph size={18} /></span>
              <div className="reviews-card-title">
                <strong>TikTok</strong>
                <div className="reviews-meta">Nuestro lado más espontáneo</div>
              </div>
            </header>
            <div className="reviews-embed">
              <div className="elfsight-app-33058824-8a9f-46fa-9b46-9e04eb967241" data-elfsight-app-lazy></div>
            </div>
            <footer className="reviews-card-foot">
              <span>¿Te animas a tu próximo cambio?</span>
              <a href="https://wa.me/17864144048" target="_blank" rel="noreferrer">Reservar cita <ArrowRight size={14} /></a>
            </footer>
          </article>
        </div>
      </section>

      <section className="services-section" id="servicios">
        <div className="services-heading"><div><div className="section-kicker light">02 / Lo que hacemos</div><h2>Rituales para<br /><em>sentirte bien.</em></h2></div><p>Todo lo que necesitas para tu mejor hair day, en un solo lugar. Cuéntanos qué imaginas y lo hacemos realidad.</p></div>
        <div className="filter-bar" role="group" aria-label="Filtrar servicios por categoría">{serviceCategories.map((category) => <button key={category.id} type="button" className={`filter-chip ${serviceCategory === category.id ? 'is-active' : ''}`} aria-pressed={serviceCategory === category.id} onClick={() => setServiceCategory(category.id)}>{category.label}<span className="filter-count">{countByCategory(services, category.id)}</span></button>)}</div>
        <div className="services-list">{visibleServices.map((service, index) => <a href="tel:+17864144048" className="service-row" key={`${service.name}-${serviceCategory}`}><span className="service-number">{String(index + 1).padStart(2, '0')}</span><div className="service-name"><h3>{service.name}</h3><p>{service.description}</p></div><span className="service-price">{service.price}</span><ArrowRight className="service-arrow" size={21} /></a>)}</div>
        <div className="services-footer"><span><Check size={16} /> Consulta personalizada incluida</span><span><Check size={16} /> Productos profesionales</span><span><Check size={16} /> Atención en español e inglés</span></div>
      </section>

      <section className="gallery-section" id="galeria">
        <div className="gallery-heading"><div className="section-kicker">03 / El espacio</div><h2>Un rincón que<br /><em>se siente como tú.</em></h2><p>Luz bonita, detalles pensados y la calma que necesitas para desconectar.</p></div>
        <div className="filter-bar" role="group" aria-label="Filtrar el espacio por categoría">{galleryCategories.map((category) => <button key={category.id} type="button" className={`filter-chip ${galleryCategory === category.id ? 'is-active' : ''}`} aria-pressed={galleryCategory === category.id} onClick={() => setGalleryCategory(category.id)}>{category.label}<span className="filter-count">{countByCategory(gallery, category.id)}</span></button>)}</div>
        <div className={`gallery-grid ${galleryCategory === 'todos' ? '' : 'is-filtered'}`}>{visibleGallery.map(({ image, index }) => <figure className={`gallery-card ${galleryCategory === 'todos' ? `gallery-card-${index + 1}` : ''}`} key={`${image.src}-${galleryCategory}`}><img src={image.src} alt={image.alt} /><figcaption><span>0{index + 1}</span>{image.label}</figcaption></figure>)}</div>
      </section>

      <section className="booking-section" id="visitanos">
        <div className="booking-panel"><div className="section-kicker light">04 / Tu próxima visita</div><h2>Haz espacio para<br /><em>sentirte increíble.</em></h2><p>Estamos en el corazón de Coral Gables. Escríbenos o llámanos y encontremos el momento perfecto para ti.</p><div className="booking-buttons"><a className="button button-light" href="tel:+17864144048"><Phone size={16} /> +1 786 414 4048</a><a className="button button-outline" href="https://wa.me/17864144048" target="_blank" rel="noreferrer">Escribir por WhatsApp <ArrowRight size={16} /></a></div></div>
        <div className="visit-details"><div className="detail-item"><MapPin size={20} /><div><strong>Encuéntranos</strong><p>4800 W Flagler St #108<br />Coral Gables, FL 33134</p><a href={googleMapsUrl} target="_blank" rel="noreferrer">Cómo llegar <ArrowRight size={14} /></a></div></div><div className="detail-item"><Clock3 size={20} /><div><strong>Horario</strong><p>Lun — Sáb · 9:00 am — 8:00 pm<br />Domingo · Con cita previa</p></div></div><div className="detail-item"><Instagram size={20} /><div><strong>Síguenos</strong><p>@lyabeauty</p><a href="#inicio">Ver Instagram <ArrowRight size={14} /></a></div></div></div>
      </section>

      <footer className="site-footer"><div className="footer-brand"><span className="brand-mark">L Y A</span><span>Beauty Studio · Miami</span></div><p>Tu belleza, a tu manera.</p><div className="footer-links"><a href="#inicio">Volver arriba ↑</a><span>© 2026 L Y A Beauty</span></div></footer>
      <a className="floating-booking" href="tel:+17864144048"><CalendarDays size={17} /> <span>Reserva tu cita</span></a>
    </main>
  );
}

export default App;
