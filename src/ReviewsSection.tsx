import { ArrowRight } from 'lucide-react';
import { contact } from './siteData';
import { GoogleGlyph, Stars, TikTokGlyph } from './ui';

export function ReviewsSection() {
  return (
    <section className="reviews-section" id="resenas">
      <div className="reviews-heading" data-reveal>
        <div>
          <div className="section-kicker">Opiniones reales</div>
          <h2>Lo dicen ellas.<br /><em>Y ellos también.</em></h2>
        </div>
        <div className="reviews-summary">
          <Stars size={15} />
          <strong>5.0</strong>
          <span>Reseñas de Google de nuestras clientas y clientes de L Y A BEAUTY · Coral Gables, más los videos que más se ven en TikTok.</span>
          <a className="text-link" href={contact.mapsUrl} target="_blank" rel="noreferrer">Leer todas las reseñas <ArrowRight size={16} /></a>
        </div>
      </div>

      <div className="reviews-grid">
        <article className="reviews-card">
          <header className="reviews-card-head">
            <span className="reviews-badge reviews-badge-google"><GoogleGlyph size={20} /></span>
            <div className="reviews-card-title">
              <strong>Google Reviews</strong>
              <div className="reviews-meta"><Stars size={11} /> 5.0 · L Y A BEAUTY</div>
            </div>
          </header>
          <div className="reviews-embed">
            <div className="elfsight-app-dc2bb9ad-7981-484f-ab0f-d4d784a31339" data-elfsight-app-lazy></div>
          </div>
          <footer className="reviews-card-foot">
            <span>Gracias por cada palabra</span>
            <a href={contact.mapsUrl} target="_blank" rel="noreferrer">Ver en Google <ArrowRight size={14} /></a>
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
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">Reservar cita <ArrowRight size={14} /></a>
          </footer>
        </article>
      </div>
    </section>
  );
}
