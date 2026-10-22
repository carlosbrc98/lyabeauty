import { useCallback, useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { galleryCategories, type GalleryImage } from './siteData';

type LightboxProps = {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
};

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const image = images[index];

  const goTo = useCallback((delta: number) => {
    onNavigate((index + delta + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        goTo(1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        goTo(-1);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>('button');
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goTo, onClose]);

  if (!image) return null;

  const categoryLabel = galleryCategories.find((category) => category.id === image.category)?.label;

  return (
    <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label="Galería de imágenes" onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Cerrar galería">
        <X size={20} />
      </button>

      <div
        className="lightbox-inner"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const delta = event.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 50) goTo(delta > 0 ? -1 : 1);
        }}
      >
        <div className="lightbox-stage">
          <img className="lightbox-image" src={image.src} alt={image.alt} />
          {images.length > 1 && (
            <>
              <button type="button" className="lightbox-nav lightbox-prev" onClick={() => goTo(-1)} aria-label="Imagen anterior">
                <ArrowRight size={20} />
              </button>
              <button type="button" className="lightbox-nav lightbox-next" onClick={() => goTo(1)} aria-label="Imagen siguiente">
                <ArrowRight size={20} />
              </button>
            </>
          )}
        </div>

        <div className="lightbox-caption" aria-live="polite">
          <div>
            <strong>{image.label}</strong>
            <span className="lightbox-meta">{categoryLabel}</span>
          </div>
          <span className="lightbox-count">{index + 1} / {images.length}</span>
        </div>

        {images.length > 1 && (
          <div className="lightbox-thumbs">
            {images.map((thumb, thumbIndex) => (
              <button
                key={thumb.src}
                type="button"
                className={`lightbox-thumb ${thumbIndex === index ? 'is-active' : ''}`}
                onClick={() => onNavigate(thumbIndex)}
                aria-label={`Ver ${thumb.label}`}
                aria-current={thumbIndex === index}
              >
                <img src={thumb.src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
