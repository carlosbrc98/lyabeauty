import { ArrowRight, Clock3, Instagram, MapPin, Phone } from 'lucide-react';
import { contact } from './siteData';

export function BookingSection() {
  return (
    <section className="booking-section" id="visitanos">
      <div className="booking-panel" data-reveal>
        <div className="section-kicker light">04 / Tu próxima visita</div>
        <h2>Haz espacio para<br /><em>sentirte increíble.</em></h2>
        <p>Estamos en el corazón de Coral Gables. Escríbenos o llámanos y encontremos el momento perfecto para ti.</p>
        <div className="booking-buttons">
          <a className="button button-light" href={contact.phoneHref}><Phone size={16} /> {contact.phone}</a>
          <a className="button button-outline" href={contact.whatsapp} target="_blank" rel="noreferrer">Escribir por WhatsApp <ArrowRight size={16} /></a>
        </div>
      </div>
      <div className="visit-details" data-reveal>
        <div className="detail-item">
          <MapPin size={20} />
          <div>
            <strong>Encuéntranos</strong>
            <p>4800 W Flagler St #108<br />Coral Gables, FL 33134</p>
            <a href={contact.mapsUrl} target="_blank" rel="noreferrer">Cómo llegar <ArrowRight size={14} /></a>
          </div>
        </div>
        <div className="detail-item">
          <Clock3 size={20} />
          <div>
            <strong>Horario</strong>
            <p>Lun — Sáb · 9:00 am — 8:00 pm<br />Domingo · Con cita previa</p>
          </div>
        </div>
        <div className="detail-item">
          <Instagram size={20} />
          <div>
            <strong>Síguenos</strong>
            <p>{contact.instagram}</p>
            <a href="#inicio">Ver Instagram <ArrowRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
