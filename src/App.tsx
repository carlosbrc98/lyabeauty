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

const services = [
  { number: '01', name: 'Corte & styling', description: 'Cortes que caen perfecto, brushing y styling para salir sintiéndote increíble.', price: 'Desde $35' },
  { number: '02', name: 'Color & balayage', description: 'Color personalizado que ilumina tu rostro y se adapta a tu estilo.', price: 'Desde $95' },
  { number: '03', name: 'Alisado', description: 'Tratamientos de alisado y cuidado para un cabello suave, brillante y manejable.', price: 'Desde $120' },
  { number: '04', name: 'Beauty rituals', description: 'Manicure, pedicure y detalles de belleza para completar tu momento.', price: 'Desde $25' },
];

const gallery = [
  { src: '/assets/images/unnamed.webp', alt: 'Estación de belleza con espejos iluminados', label: 'El espacio' },
  { src: '/assets/images/unnamed_(1).webp', alt: 'Espejo iluminado del salón', label: 'Los detalles' },
  { src: '/assets/images/unnamed_(2).webp', alt: 'Entrada de L Y A Beauty', label: 'Bienvenida' },
];

const reviews = [
  'Los precios son muy económicos y el servicio es de muy buena calidad.',
  'Es donde me hago mi alisado y corte de cabello.',
  'Muy buena atención, me encantó mi cabello.',
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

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
          <div className="hero-note"><div className="stars"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div><span>5.060 opiniones en Google</span></div>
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
        <div className="intro-quote"><span className="quote-mark">“</span><p>Los precios son muy económicos y el servicio es de muy buena calidad.</p><span className="quote-author">— Una clienta feliz</span></div>
      </section>

      <section className="reviews-section" id="resenas">
        <div className="reviews-heading"><div><div className="section-kicker">Opiniones reales</div><h2>Lo dicen ellas.<br /><em>Y ellos también.</em></h2></div><div className="reviews-summary"><div className="stars"><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /></div><strong>5.060</strong><span>opiniones en Google</span><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=L%20Y%20A%20Beauty%204800%20W%20Flagler%20St%20Coral%20Gables%20FL%2033134" target="_blank" rel="noreferrer">Ver todas las opiniones <ArrowRight size={16} /></a></div></div>
        <div className="reviews-grid">{reviews.map((review, index) => <article className="review-card" key={review}><div className="review-top"><span className="review-google">Google</span><span className="review-stars"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /></span></div><p>“{review}”</p><span className="review-label">Cliente verificado · Opinión {index + 1}</span></article>)}</div>
        <div className="reviews-scroll-note"><span className="scroll-line" /> Desliza para ver más opiniones <ArrowRight size={15} /></div>
      </section>

      <section className="services-section" id="servicios">
        <div className="services-heading"><div><div className="section-kicker light">02 / Lo que hacemos</div><h2>Rituales para<br /><em>sentirte bien.</em></h2></div><p>Todo lo que necesitas para tu mejor hair day, en un solo lugar. Cuéntanos qué imaginas y lo hacemos realidad.</p></div>
        <div className="services-list">{services.map((service) => <a href="tel:+17864144048" className="service-row" key={service.number}><span className="service-number">{service.number}</span><div className="service-name"><h3>{service.name}</h3><p>{service.description}</p></div><span className="service-price">{service.price}</span><ArrowRight className="service-arrow" size={21} /></a>)}</div>
        <div className="services-footer"><span><Check size={16} /> Consulta personalizada incluida</span><span><Check size={16} /> Productos profesionales</span><span><Check size={16} /> Atención en español e inglés</span></div>
      </section>

      <section className="gallery-section" id="galeria">
        <div className="gallery-heading"><div className="section-kicker">03 / El espacio</div><h2>Un rincón que<br /><em>se siente como tú.</em></h2><p>Luz bonita, detalles pensados y la calma que necesitas para desconectar.</p></div>
        <div className="gallery-grid">{gallery.map((image, index) => <figure className={`gallery-card gallery-card-${index + 1}`} key={image.src}><img src={image.src} alt={image.alt} /><figcaption><span>0{index + 1}</span>{image.label}</figcaption></figure>)}</div>
      </section>

      <section className="booking-section" id="visitanos">
        <div className="booking-panel"><div className="section-kicker light">04 / Tu próxima visita</div><h2>Haz espacio para<br /><em>sentirte increíble.</em></h2><p>Estamos en el corazón de Coral Gables. Escríbenos o llámanos y encontremos el momento perfecto para ti.</p><div className="booking-buttons"><a className="button button-light" href="tel:+17864144048"><Phone size={16} /> +1 786 414 4048</a><a className="button button-outline" href="https://wa.me/17864144048" target="_blank" rel="noreferrer">Escribir por WhatsApp <ArrowRight size={16} /></a></div></div>
        <div className="visit-details"><div className="detail-item"><MapPin size={20} /><div><strong>Encuéntranos</strong><p>4800 W Flagler St #108<br />Coral Gables, FL 33134</p><a href="https://www.google.com/maps/search/?api=1&query=4800+W+Flagler+St+%23108+Coral+Gables+FL+33134" target="_blank" rel="noreferrer">Cómo llegar <ArrowRight size={14} /></a></div></div><div className="detail-item"><Clock3 size={20} /><div><strong>Horario</strong><p>Lun — Sáb · 9:00 am — 8:00 pm<br />Domingo · Con cita previa</p></div></div><div className="detail-item"><Instagram size={20} /><div><strong>Síguenos</strong><p>@lyabeauty</p><a href="#inicio">Ver Instagram <ArrowRight size={14} /></a></div></div></div>
      </section>

      <footer className="site-footer"><div className="footer-brand"><span className="brand-mark">L Y A</span><span>Beauty Studio · Miami</span></div><p>Tu belleza, a tu manera.</p><div className="footer-links"><a href="#inicio">Volver arriba ↑</a><span>© 2026 L Y A Beauty</span></div></footer>
      <a className="floating-booking" href="tel:+17864144048"><CalendarDays size={17} /> <span>Reserva tu cita</span></a>
    </main>
  );
}

export default App;
