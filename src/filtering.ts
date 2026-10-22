export function matchesCategory(itemCategory: string, activeCategory: string) {
  return activeCategory === 'todos' || itemCategory === activeCategory;
}

export function countByCategory<T extends { category: string }>(items: T[], categoryId: string) {
  return categoryId === 'todos' ? items.length : items.filter((item) => item.category === categoryId).length;
}
