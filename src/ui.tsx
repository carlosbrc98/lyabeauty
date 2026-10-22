import { Star } from 'lucide-react';
import { countByCategory } from './filtering';
import type { Category } from './siteData';

export function Stars({ size = 14 }: { size?: number }) {
  return (
    <div className="stars" role="img" aria-label="5 de 5 estrellas">
      {[0, 1, 2, 3, 4].map((index) => <Star key={index} size={size} fill="currentColor" aria-hidden="true" />)}
    </div>
  );
}

export function GoogleGlyph({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#ea4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285f4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#fbbc05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34a853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.16 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function TikTokGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M16.6 5.82A5.4 5.4 0 0 1 15.3 2.5h-3.2v12.2a2.7 2.7 0 1 1-2.7-2.7c.24 0 .47.03.69.09V8.8a5.94 5.94 0 0 0-.69-.04 5.9 5.9 0 1 0 5.9 5.9V8.83a8.63 8.63 0 0 0 4.48 1.25V6.9a5.38 5.38 0 0 1-3.18-1.08z" />
    </svg>
  );
}

type FilterBarProps = {
  ariaLabel: string;
  categories: Category[];
  activeCategory: string;
  onSelect: (categoryId: string) => void;
  items: { category: string }[];
};

export function FilterBar({ ariaLabel, categories, activeCategory, onSelect, items }: FilterBarProps) {
  return (
    <div className="filter-bar" role="group" aria-label={ariaLabel}>
      {categories.map((category) => {
        const isActive = activeCategory === category.id;
        return (
          <button key={category.id} type="button" className={`filter-chip ${isActive ? 'is-active' : ''}`} aria-pressed={isActive} onClick={() => onSelect(category.id)}>
            {category.label}
            <span className="filter-count">{countByCategory(items, category.id)}</span>
          </button>
        );
      })}
    </div>
  );
}
