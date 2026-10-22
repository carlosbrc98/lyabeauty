import { CalendarDays } from 'lucide-react';
import { useScrollState } from './hooks';
import { contact } from './siteData';

export function FloatingBooking() {
  const { scrolled } = useScrollState();

  return (
    <a className={`floating-booking ${scrolled ? 'is-visible' : ''}`} href={contact.phoneHref}>
      <CalendarDays size={17} /> <span>Reserva tu cita</span>
    </a>
  );
}
