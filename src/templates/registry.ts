import { arjun, divya, mina, rahul, sneha, type Portfolio } from '../lib/data'

export type Template = { id: 'mina' | 'orbit' | 'terrain' | 'skyline' | 'paper'; kind: '3D' | '2D'; name: string; title: string; pitch: string; goodFor: string; demo: Portfolio }

/** To add a sample: build it in src/samples, add an entry here and a case in PortfolioView. */
export const templates: Template[] = [
  { id: 'mina', kind: '3D', name: 'Mina', title: 'Mina -- 3D Creator', pitch: 'A dark creator portfolio with a 3D character that watches your cursor.', goodFor: '3D artists and designers', demo: mina },
  { id: 'orbit', kind: '3D', name: 'Orbit', title: 'Divya Nair -- Portfolio', pitch: 'A glowing 3D core circled by your skills, on deep violet.', goodFor: 'AI, data and full-stack students', demo: divya },
  { id: 'terrain', kind: '3D', name: 'Terrain', title: 'Rahul Menon -- Portfolio', pitch: 'A 3D landscape that rolls toward you as you read.', goodFor: 'civil, mechanical and geography students', demo: rahul },
  { id: 'skyline', kind: '3D', name: 'Skyline', title: 'Sneha Iyer -- Portfolio', pitch: 'A 3D block city that rises around your cursor.', goodFor: 'game and app developers', demo: sneha },
  { id: 'paper', kind: '2D', name: 'Paper', title: 'Arjun Kumar -- Portfolio', pitch: 'A bright, flat design that is quick to read and fast on any phone.', goodFor: 'sending to recruiters', demo: arjun },
]

export const getTemplate = (id?: string) => templates.find((t) => t.id === id) ?? templates[0]
