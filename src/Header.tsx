import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { useActiveSection, useMobileMenu, useScrollState } from './hooks';
import { contact, navLinks, sectionIds } from './siteData';

export function Header() {
  const { scrolled, progress } = useScrollState();
  const activeSection = useActiveSection(sectionIds);
  const { menuOpen, toggleMenu, closeMenu } = useMobileMenu();

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
      <a className="brand" href="#inicio" onClick={closeMenu} aria-label="L Y A Beauty inicio">
        <span className="brand-mark">L Y A</span>
        <span className="brand-subtitle">BEAUTY STUDIO</span>
      </a>

      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'is-active' : ''} onClick={closeMenu}>{link.label}</a>
        ))}
        <a className="mobile-cta" href={contact.phoneHref} onClick={closeMenu}><Phone size={15} /> Llamar · {contact.phone}</a>
        <a className="mobile-cta mobile-cta-outline" href={contact.whatsapp} target="_blank" rel="noreferrer" onClick={closeMenu}>Escribir por WhatsApp <ArrowRight size={15} /></a>
      </nav>

      <div className="header-actions">
        <a className="language" href="#inicio" aria-label="Cambiar idioma a inglés">EN <ChevronDown size={14} /></a>
        <a className="header-booking" href={contact.phoneHref}>Reservar cita <ArrowRight size={16} /></a>
        <button className="menu-toggle" onClick={toggleMenu} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
