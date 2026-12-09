export type Service = { name: string; description: string }
export type Project = { title: string; category: string; description: string; tags: string; link: string; img1: string; img2: string; img3: string }
export type Experience = { role: string; org: string; period: string; detail: string }
export type Education = { school: string; degree: string; period: string; score: string }
export type Award = { title: string; detail: string }

export type Portfolio = {
  name: string
  role: string
  headline: string
  about: string
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  photo: string
  /** 'character' = the animated 3D character, 'photo' = the student's own picture */
  portrait: string
  skills: string[]
  services: Service[]
  projects: Project[]
  experience: Experience[]
  education: Education[]
  awards: Award[]
}

// The people below are made up. Contact details are placeholders.
const at = (name: string) => (name.startsWith('http') ? name : `/img/${name}`)
const p = (title: string, category: string, description: string, tags: string, ...img: string[]): Project => ({
  title, category, description, tags, link: '', img1: at(img[0]), img2: at(img[1]), img3: at(img[2]),
})

export const mina: Portfolio = {
  name: 'Mina',
  role: '3D creator',
  headline: 'a 3d creator driven by crafting striking and unforgettable projects',
  about: "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!",
  location: 'Seoul, South Korea',
  email: 'mina@example.com',
  phone: '',
  github: 'github.com/your-handle',
  linkedin: 'linkedin.com/in/your-handle',
  photo: '',
  portrait: 'character',
  skills: ['Blender', 'Cinema 4D', 'Three.js', 'Substance Painter', 'Figma', 'After Effects', 'React', 'Octane'],
  services: [
    { name: '3D Modeling', description: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.' },
    { name: 'Rendering', description: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.' },
    { name: 'Motion Design', description: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.' },
    { name: 'Branding', description: 'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.' },
    { name: 'Web Design', description: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.' },
  ],
  projects: [
    p('Nextlevel Studio', 'Client', 'Product visuals for an audio brand launch: modelling, materials and studio lighting.', 'Blender, Cycles', "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85", "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85", "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85"),
    p('Aura Brand Identity', 'Personal', 'A playful identity built from soft shapes, with packaging mock-ups and a motion kit.', 'Cinema 4D, Figma', "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85", "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85", "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85"),
    p('Solaris Digital', 'Client', 'A set of hero illustrations and a landing page for a data company.', 'Three.js, React', "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85", "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85", "https://images.higgs.ai/?output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85"),
  ],
  experience: [
    { role: '3D designer', org: 'Freelance', period: '2023 to now', detail: 'Product renders and brand visuals for small studios.' },
    { role: 'Design intern', org: 'Motion studio', period: '2022', detail: 'Built animation loops and helped with art direction.' },
  ],
  education: [{ school: 'University of Art and Design', degree: 'B.F.A. Digital Media', period: '2019 to 2023', score: '' }],
  awards: [{ title: 'Student render showcase', detail: 'Shortlisted for a product visualisation piece.' }],
}

export const arjun: Portfolio = {
  ...mina,
  name: 'Arjun Kumar',
  role: 'Frontend developer',
  headline: 'I build friendly web apps that solve everyday campus problems.',
  about: 'Final-year computer science student. I enjoy turning a messy process into a screen people understand in seconds. Looking for a frontend or full-stack role.',
  location: 'Coimbatore, India',
  email: 'arjun@example.com',
  portrait: 'character',
  skills: ['JavaScript', 'TypeScript', 'React', 'HTML and CSS', 'Node.js', 'PostgreSQL', 'Git', 'Figma'],
  services: [
    { name: 'Web apps', description: 'Responsive React apps that work well on cheap phones and slow networks.' },
    { name: 'UI design', description: 'Wireframes and prototypes tested with classmates before I write code.' },
    { name: 'APIs', description: 'Small, well-documented Node.js services with a SQL database.' },
  ],
  projects: [
    p('Canteen Queue', 'College', 'Shows live canteen wait times and lets students order ahead.', 'React, Firebase', 'queue.svg', 'booking.svg', 'notes.svg'),
    p('Notes Finder', 'Personal', 'Searches scanned class notes using text recognition.', 'Python, OCR', 'notes.svg', 'queue.svg', 'booking.svg'),
    p('Lab Booking', 'College', 'A calendar that stops two teams claiming the same lab bench.', 'Node.js, PostgreSQL', 'booking.svg', 'notes.svg', 'queue.svg'),
  ],
  experience: [
    { role: 'Web lead', org: 'College coding club', period: '2025 to now', detail: 'Run weekly build sessions and maintain the club website.' },
    { role: 'Frontend intern', org: 'Local software company', period: 'Summer 2025', detail: 'Rebuilt a signup flow and cut it from five steps to two.' },
  ],
  education: [{ school: 'Your College of Engineering', degree: 'B.E. Computer Science', period: '2023 to 2027', score: 'CGPA 8.6' }],
  awards: [
    { title: 'Hackathon finalist', detail: 'Built the first version of Canteen Queue in 24 hours.' },
    { title: 'Web development certificate', detail: 'Replace this with your own course or certification.' },
  ],
}

export const divya: Portfolio = {
  ...arjun,
  name: 'Divya Nair',
  role: 'AI and data student',
  headline: 'I turn raw data into tools that help people decide.',
  about: 'Third-year student in artificial intelligence and data science. I like small models that are honest about what they do not know, and dashboards a non-programmer can read.',
  location: 'Kochi, India',
  email: 'divya@example.com',
  skills: ['Python', 'Pandas', 'scikit-learn', 'PyTorch', 'SQL', 'FastAPI', 'React', 'Power BI'],
  services: [
    { name: 'Data analysis', description: 'Cleaning, exploring and charting data to answer one clear question.' },
    { name: 'Machine learning', description: 'Training and testing models, with plain reports on where they fail.' },
    { name: 'Dashboards', description: 'Live views that a department can use without any training.' },
  ],
  projects: [
    p('Attendance Insights', 'College', 'A dashboard that spots students who may fall short of attendance early.', 'Python, Power BI', 'city.webp', 'queue.svg', 'stack.webp'),
    p('Leaf Doctor', 'Personal', 'Identifies common crop leaf diseases from a phone photo.', 'PyTorch, FastAPI', 'crystals.webp', 'notes.svg', 'knot.webp'),
    p('Orbit Tracker', 'Hobby', 'Plots satellite passes over your town using open orbit data.', 'React, Three.js', 'planet.webp', 'booking.svg', 'rocket.webp'),
  ],
  education: [{ school: 'Your College of Engineering', degree: 'B.Tech. AI and Data Science', period: '2024 to 2028', score: 'CGPA 8.9' }],
  experience: [
    { role: 'Data analyst intern', org: 'Hospital records office', period: 'Summer 2025', detail: 'Cleaned patient visit data and built a weekly report that saved a day of manual work.' },
    { role: 'Member', org: 'AI and data club', period: '2025 to now', detail: 'Teach beginners how to read a confusion matrix.' },
  ],
  awards: [
    { title: 'Data science competition', detail: 'Top 10 in a campus prediction challenge.' },
    { title: 'Machine learning certificate', detail: 'Replace this with your own course or certification.' },
  ],
}

export const rahul: Portfolio = {
  ...divya,
  name: 'Rahul Menon',
  role: 'Civil engineering student',
  headline: 'I model sites and structures before anyone pours concrete.',
  about: 'Final-year civil engineering student interested in surveying, building information modelling and drainage design. I like checking a plan against the real ground.',
  location: 'Madurai, India',
  email: 'rahul@example.com',
  skills: ['AutoCAD', 'Revit', 'STAAD.Pro', 'QGIS', 'Surveying', 'Estimation', 'Python', 'Excel'],
  services: [
    { name: 'Site mapping', description: 'Contour maps and drainage studies from survey data.' },
    { name: '3D modelling', description: 'Building models that show clashes before construction.' },
    { name: 'Estimation', description: 'Clear quantity and cost sheets for small projects.' },
  ],
  projects: [
    p('Campus Drainage Study', 'College', 'Mapped low spots on campus and proposed a drain layout.', 'QGIS, Surveying', 'crystals.webp', 'city.webp', 'stack.webp'),
    p('Library Block Model', 'College', 'A coordinated building model of a three-storey block.', 'Revit', 'city.webp', 'stack.webp', 'crystals.webp'),
    p('Footbridge Design', 'Team', 'Load checks and drawings for a pedestrian bridge.', 'STAAD.Pro, AutoCAD', 'stack.webp', 'crystals.webp', 'city.webp'),
  ],
  education: [{ school: 'Your College of Engineering', degree: 'B.E. Civil Engineering', period: '2023 to 2027', score: 'CGPA 8.2' }],
  experience: [
    { role: 'Site assistant', org: 'Local construction firm', period: 'Summer 2025', detail: 'Helped with levelling and checked drawings against the work on site.' },
    { role: 'Student chapter volunteer', org: 'Civil engineers association', period: '2024 to now', detail: 'Organised a surveying workshop for first-year students.' },
  ],
  awards: [
    { title: 'Design contest winner', detail: 'First place for a low-cost drainage layout.' },
    { title: 'AutoCAD certificate', detail: 'Replace this with your own course or certification.' },
  ],
}

export const sneha: Portfolio = {
  ...arjun,
  name: 'Sneha Iyer',
  role: 'Game developer',
  headline: 'I make small games that are easy to learn and hard to put down.',
  about: 'Third-year student who builds games in Unity and the browser. I care about how a jump feels and test every level with friends.',
  location: 'Bengaluru, India',
  email: 'sneha@example.com',
  skills: ['Unity', 'C#', 'Godot', 'Three.js', 'Blender', 'Pixel art', 'Git', 'Level design'],
  services: [
    { name: 'Gameplay', description: 'Movement, controls and game rules that feel responsive.' },
    { name: '3D art', description: 'Low-poly characters and props made in Blender.' },
    { name: 'Web games', description: 'Games that run in a browser with nothing to install.' },
  ],
  projects: [
    p('Rocket Hop', 'Personal', 'A one-button game about landing on tiny planets.', 'Unity, C#', 'rocket.webp', 'planet.webp', 'donut.webp'),
    p('Block City', 'Game jam', 'Stack a skyline before the timer runs out.', 'Three.js', 'city.webp', 'stack.webp', 'knot.webp'),
    p('Crystal Cave', 'College', 'A puzzle explorer with light and mirrors.', 'Godot', 'crystals.webp', 'knot.webp', 'planet.webp'),
  ],
  experience: [
    { role: 'Game developer', org: 'Indie team (volunteer)', period: '2025 to now', detail: 'Built the movement and level tools for a puzzle platformer.' },
    { role: 'Lead', org: 'College game jam club', period: '2024 to now', detail: 'Run a monthly 48-hour jam with about 40 students.' },
  ],
  education: [{ school: 'Your College of Engineering', degree: 'B.Sc. Computer Science (Games)', period: '2024 to 2027', score: 'CGPA 8.4' }],
  awards: [
    { title: 'Game jam winner', detail: 'First place for Rocket Hop at a 48-hour jam.' },
    { title: 'Unity certificate', detail: 'Replace this with your own course or certification.' },
  ],
}
