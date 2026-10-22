import { ArrowRight } from 'lucide-react';

export function IntroSection() {
  return (
    <section className="intro-section" id="historia">
      <div className="section-kicker">01 / La esencia</div>
      <div className="intro-content" data-reveal>
        <h2>Más que un salón.<br /><em>Tu lugar feliz.</em></h2>
        <div className="intro-text"><p>En L Y A Beauty creemos que arreglarte no es vanidad. Es una forma de volver a ti, de regalarte tiempo y de recordar lo bien que se siente salir al mundo con confianza.</p><a className="text-link" href="#visitanos">Conoce nuestra historia <ArrowRight size={16} /></a></div>
      </div>
      <div className="intro-quote" data-reveal><span className="quote-mark">“</span><p>Cuidar tu cabello no es vanidad: es una forma de volver a ti.</p><span className="quote-author">— L Y A Beauty</span></div>
    </section>
  );
}
