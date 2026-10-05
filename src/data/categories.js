export const CATEGORIES = [
  {
    key: 'Superintelligence risks',
    label: 'Superintelligence risks',
    shortLabel: 'Superintelligence',
  },
  {
    key: 'Economic displacement',
    label: 'Economic displacement',
    shortLabel: 'Displacement',
  },
  {
    key: 'Economic growth and datacenters',
    label: 'Economic growth and datacenters',
    shortLabel: 'Growth & Datacenters',
  },
  {
    key: 'Generative AI and intellectual property',
    label: 'Generative AI and IP',
    shortLabel: 'Gen AI & IP',
  },
  {
    key: 'Education',
    label: 'Education',
    shortLabel: 'Education',
  },
];

export function getCategoryLabel(key) {
  if (!key) return '';
  const lower = key.toLowerCase();
  const found = CATEGORIES.find(
    (c) => c.key.toLowerCase() === lower || c.label.toLowerCase() === lower
  );
  return found ? found.label : key;
}

export function getCategoryData(categories, key) {
  if (!categories || !key) return null;
  if (categories[key]) return categories[key];
  const lower = key.toLowerCase();
  const foundKey = Object.keys(categories).find((k) => k.toLowerCase() === lower);
  return foundKey ? categories[foundKey] : null;
}
