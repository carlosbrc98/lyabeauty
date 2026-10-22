import { ArrowRight, Phone } from 'lucide-react';
import { contact } from './siteData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main" data-reveal>
        <div className="footer-brand">
          <span className="brand-mark">L Y A</span>
          <span className="brand-subtitle">BEAUTY STUDIO</span>
          <p>Tu belleza, a tu manera.<br /><em>Beauty is a ritual.</em></p>
        </div>
        <nav className="footer-nav" aria-label="Enlaces del pie de página">
          <span className="footer-title">Explora</span>
          <a href="#historia">Nuestra esencia</a>
          <a href="#servicios">Servicios</a>
          <a href="#galeria">El espacio</a>
          <a href="#resenas">Reseñas</a>
          <a href="#visitanos">Visítanos</a>
        </nav>
        <div className="footer-contact">
          <span className="footer-title">Reservas</span>
          <a href={contact.phoneHref}><Phone size={15} /> {contact.phone}</a>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer"><ArrowRight size={15} /> WhatsApp</a>
          <p>4800 W Flagler St #108<br />Coral Gables, FL 33134</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 L Y A Beauty · Coral Gables, Miami. Developer by <a href="https://www.github.com/carterror" target="_blank" rel="noreferrer">+++3RR0R+++</a></span>
        <a href="#inicio">Volver arriba ↑</a>
      </div>
    </footer>
  );
}
