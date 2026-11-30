export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1775135981378-4e7c1767436d?auto=format&fit=crop&w=1800&q=80',
  heroAccent:
    'https://images.unsplash.com/photo-1516008684536-605574d804ce?auto=format&fit=crop&w=1200&q=80',
  studioInterior:
    'https://images.unsplash.com/photo-1608666599953-b951163495f4?auto=format&fit=crop&w=1600&q=80',
  artistSketching:
    'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1400&q=80',
  workstation:
    'https://images.unsplash.com/photo-1595747644932-abb68f85f419?auto=format&fit=crop&w=1400&q=80',
  flashSheets:
    'https://images.unsplash.com/photo-1681740230863-27e8fb4b12e3?auto=format&fit=crop&w=1400&q=80',
  consultation:
    'https://images.unsplash.com/photo-1753260814170-9f77d48c016e?auto=format&fit=crop&w=1400&q=80',
  fineLine:
    'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=1400&q=80',
  portfolio:
    'https://images.unsplash.com/photo-1546432635-c2476e6a2a25?auto=format&fit=crop&w=1400&q=80',
  inkTools:
    'https://images.unsplash.com/photo-1526893299283-37e82b1e4da5?auto=format&fit=crop&w=1400&q=80',
  sketchbook:
    'https://images.unsplash.com/photo-1537209383625-19584677a4d3?auto=format&fit=crop&w=1400&q=80',
  artistPortrait:
    'https://images.unsplash.com/photo-1542740348-39501cd6e2b4?auto=format&fit=crop&w=1400&q=80',
};

export function serviceImage(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('fine')) return IMAGES.fineLine;
  if (n.includes('cover')) return IMAGES.portfolio;
  if (n.includes('touch')) return IMAGES.workstation;
  if (n.includes('custom')) return IMAGES.artistSketching;
  if (n.includes('small')) return IMAGES.inkTools;
  if (n.includes('consult')) return IMAGES.consultation;
  if (n.includes('flash')) return IMAGES.flashSheets;
  if (n.includes('sketch')) return IMAGES.sketchbook;
  return IMAGES.studioInterior;
}
