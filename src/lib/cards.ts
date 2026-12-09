/** Screenshots of the samples (public/thumbs), shown on the homepage. */
const card = (id: string, part: string, title: string, text: string) => ({ id, src: `/thumbs/${id}-${part}.jpg`, title, text, part })

export const cards = [
  card('mina', 'hero', 'Mina', '3D. A character that follows your cursor.'),
  card('orbit', 'hero', 'Orbit', '3D. Your skills circle a glowing core.'),
  card('terrain', 'hero', 'Terrain', '3D. A landscape rolling to the horizon.'),
  card('skyline', 'hero', 'Skyline', '3D. A block city that follows your cursor.'),
  card('paper', 'hero', 'Paper', '2D. Bright, flat and quick to read.'),
  card('mina', 'projects', 'Stacking projects', 'Cards that pile up as you scroll.'),
  card('paper', 'projects', 'Project grid', 'Click any project for its details.'),
  card('orbit', 'journey', 'Journey', 'Experience, education and achievements.'),
]
