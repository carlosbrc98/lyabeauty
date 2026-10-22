import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { matchesCategory } from './filtering';
import { contact, serviceCategories, services } from './siteData';
import { FilterBar } from './ui';

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const visibleServices = services.filter((service) => matchesCategory(service.category, activeCategory));

  return (
    <section className="services-section" id="servicios">
      <div className="services-heading" data-reveal><div><div className="section-kicker light">02 / Lo que hacemos</div><h2>Rituales para<br /><em>sentirte bien.</em></h2></div><p>Todo lo que necesitas para tu mejor hair day, en un solo lugar. Cuéntanos qué imaginas y lo hacemos realidad.</p></div>
      <FilterBar
        ariaLabel="Filtrar servicios por categoría"
        categories={serviceCategories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
        items={services}
      />
      <div className="services-list">
        {visibleServices.map((service, index) => (
          <a href={contact.phoneHref} className="service-row" key={`${service.name}-${activeCategory}`}>
            <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
            <div className="service-name"><h3>{service.name}</h3><p>{service.description}</p></div>
            <span className="service-meta">
              <span className="service-price">{service.price}</span>
              <span className="service-tag">{serviceCategories.find((category) => category.id === service.category)?.label}</span>
            </span>
            <ArrowRight className="service-arrow" size={21} />
          </a>
        ))}
      </div>
      <div className="services-footer"><span><Check size={16} /> Consulta personalizada incluida</span><span><Check size={16} /> Productos profesionales</span><span><Check size={16} /> Atención en español e inglés</span></div>
    </section>
  );
}
