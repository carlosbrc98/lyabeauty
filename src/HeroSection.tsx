import { ArrowRight, Sparkles } from 'lucide-react';
import { contact } from './siteData';
import { Stars } from './ui';

export function HeroSection() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> L Y A BEAUTY · Coral Gables · Miami</div>
        <h1>Tu belleza,<br /><em>a tu manera.</em></h1>
        <p className="hero-description">Un espacio para verte, sentirte y salir siendo más tú. Belleza honesta, manos expertas y un ratito solo para ti.</p>
        <div className="hero-actions">
          <a className="button button-dark" href={contact.phoneHref}>Reserva tu momento <ArrowRight size={17} /></a>
          <a className="text-link" href="#servicios">Conoce nuestros servicios <ArrowRight size={16} /></a>
        </div>
        <div className="hero-note"><Stars size={14} /><span>5.0 en Google · reseñas reales de L Y A BEAUTY · Coral Gables</span></div>
      </div>
      <div className="hero-image-wrap">
        <img src="/assets/images/unnamed_(2).webp" alt="Interior de L Y A Beauty" className="hero-image" />
        <div className="hero-image-caption"><span>Desde 2018</span><span className="caption-dot" /><span>L Y A BEAUTY · Coral Gables</span></div>
        <div className="hero-stamp"><Sparkles size={22} /><span>BEAUTY<br />IS A RITUAL</span></div>
        <div className="hero-badge"><strong>5.0</strong><div><Stars size={12} /><span>Google Reviews</span></div></div>
      </div>
      <div className="scroll-cue"><span>Scroll to explore</span><span className="scroll-line" /></div>
    </section>
  );
}
