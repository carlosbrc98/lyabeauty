import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2 } from 'lucide-react';
import { matchesCategory } from './filtering';
import { Lightbox } from './Lightbox';
import { gallery, galleryCategories } from './siteData';
import { FilterBar } from './ui';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const isFiltered = activeCategory !== 'todos';
  const visibleGallery = gallery
    .map((image, index) => ({ image, index }))
    .filter(({ image }) => matchesCategory(image.category, activeCategory));
  const lightboxImages = visibleGallery.map(({ image }) => image);

  const openLightbox = (position: number, trigger: HTMLButtonElement) => {
    lastTrigger.current = trigger;
    setActiveIndex(position);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    lastTrigger.current?.focus();
  };

  return (
    <section className="gallery-section" id="galeria">
      <div className="gallery-heading" data-reveal><div className="section-kicker">03 / El espacio</div><h2>Un rincón que<br /><em>se siente como tú.</em></h2><p>Luz bonita, detalles pensados y la calma que necesitas para desconectar.</p></div>
      <FilterBar
        ariaLabel="Filtrar el espacio por categoría"
        categories={galleryCategories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
        items={gallery}
      />
      <div className={`gallery-grid ${isFiltered ? 'is-filtered' : ''}`}>
        {visibleGallery.map(({ image, index }, position) => (
          <figure className={`gallery-card ${isFiltered ? '' : `gallery-card-${index + 1}`}`} key={`${image.src}-${activeCategory}`}>
            <button
              type="button"
              className="gallery-card-trigger"
              onClick={(event) => openLightbox(position, event.currentTarget)}
              aria-label={`Ampliar imagen: ${image.label}`}
            >
              <img src={image.src} alt={image.alt} />
            </button>
            <span className="gallery-zoom" aria-hidden="true"><Maximize2 size={16} /></span>
            <figcaption><span>0{index + 1}</span>{image.label}</figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && createPortal(
        <Lightbox
          images={lightboxImages}
          index={Math.min(activeIndex, lightboxImages.length - 1)}
          onClose={closeLightbox}
          onNavigate={setActiveIndex}
        />,
        document.body,
      )}
    </section>
  );
}
