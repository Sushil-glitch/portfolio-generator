import { motion } from 'motion/react'
import { useCallback, useState, type ReactNode } from 'react'
import Stage from '../../components/Stage'
import type { Portfolio, Project } from '../../lib/data'
import { imageUrl } from '../../lib/storage'
import { contactLinks, go, ProjectDialog } from '../shared'
import OrbitScene from './OrbitScene'
import SkylineScene from './SkylineScene'
import TerrainScene from './TerrainScene'
import './classic.css'

const Reveal = ({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.55, delay }}>
    {children}
  </motion.div>
)

/** Flat illustration of a desk, used by the 2D design when there is no photo. */
const Desk = () => (
  <svg className="c-art" viewBox="0 0 420 360" role="img" aria-label="Illustration of a laptop on a desk">
    <circle cx="230" cy="170" r="150" fill="#ffd23f" />
    <rect x="95" y="90" width="250" height="165" rx="14" fill="#14213d" />
    <rect x="108" y="103" width="224" height="139" rx="6" fill="#fff" />
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.rect key={i} x={124 + (i % 3) * 16} y={122 + i * 22} height="10" rx="5" fill={['#ff6b57', '#3a6df0', '#18a57a'][i % 3]} initial={{ width: 0 }} animate={{ width: [150, 96, 170, 78, 128][i] }} transition={{ delay: 0.5 + i * 0.25, duration: 0.6 }} />
    ))}
    <path d="M60 258h320l-18 22H78z" fill="#31415f" />
    <rect x="30" y="280" width="380" height="14" rx="7" fill="#14213d" />
    <rect x="48" y="226" width="40" height="54" rx="8" fill="#ff6b57" />
    <path d="M88 238c22 0 22 28 0 28" fill="none" stroke="#ff6b57" strokeWidth="8" />
    <motion.path d="M60 214c-10-14 12-18 2-34M76 214c-10-14 12-18 2-34" fill="none" stroke="#14213d" strokeWidth="4" strokeLinecap="round" animate={{ y: [0, -8, 0], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2.4 }} />
    <motion.g animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
      <rect x="330" y="50" width="66" height="50" rx="12" fill="#3a6df0" />
      <path d="M350 64l-12 11 12 11M376 64l12 11-12 11" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </motion.g>
  </svg>
)

export default function Classic({ data, variant }: { data: Portfolio; variant: 'orbit' | 'terrain' | 'skyline' | 'paper' }) {
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const photo = data.portrait === 'photo' ? imageUrl(data.photo) : undefined
  const projects = data.projects.filter((p) => p.title)
  const jobs = data.experience.filter((e) => e.role || e.org)
  const schools = data.education.filter((e) => e.school)
  const awards = data.awards.filter((a) => a.title)
  const services = data.services.filter((s) => s.name)

  return (
    <main className={`cl cl-${variant}`}>
      <nav className="c-nav">
        <b>{data.name.split(' ')[0]}</b>
        {[['About', 'c-about'], ['Projects', 'c-projects'], ['Journey', 'c-journey'], ['Contact', 'c-contact']].map(([label, id]) => (
          <button key={id} onClick={go(id)}>{label}</button>
        ))}
      </nav>

      <header className="c-hero">
        {variant !== 'paper' && (
          <Stage>
            {variant === 'orbit' ? <OrbitScene count={data.skills.length} /> : variant === 'terrain' ? <TerrainScene /> : <SkylineScene />}
          </Stage>
        )}
        <motion.div className="c-intro" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          {photo && <img className="c-photo" src={photo} alt={data.name} />}
          <p className="c-role">{data.role}</p>
          <h1>{data.name || 'Your name'}</h1>
          <p>{data.headline}</p>
          <div className="c-buttons">
            <button onClick={go('c-projects')}>See my work</button>
            <button onClick={go('c-contact')}>Contact me</button>
          </div>
        </motion.div>
        {variant === 'paper' && <Desk />}
      </header>

      <section id="c-about">
        <Reveal>
          <h2>About me</h2>
          <p className="c-lead">{data.about}</p>
        </Reveal>
        <ul className="c-skills">
          {data.skills.map((s, i) => (
            <motion.li key={s + i} whileHover={{ y: -6, rotate: i % 2 ? 3 : -3 }}>{s}</motion.li>
          ))}
        </ul>
        {services.length > 0 && (
          <div className="c-grid">
            {services.map((s, i) => (
              <Reveal key={i} className="c-box" delay={i * 0.08}>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section id="c-projects">
        <h2>Projects</h2>
        <div className="c-grid">
          {projects.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <button className="c-project" onClick={() => setOpen(p)}>
                {imageUrl(p.img1) ? <img src={imageUrl(p.img1)} alt="" loading="lazy" /> : <span className="c-noimg" />}
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <small>{p.tags}</small>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="c-journey">
        <h2>Journey</h2>
        <ol className="c-line">
          {jobs.map((e, i) => (
            <li key={'j' + i}><small>{e.period}</small><h3>{[e.role, e.org].filter(Boolean).join(', ')}</h3><p>{e.detail}</p></li>
          ))}
          {schools.map((e, i) => (
            <li key={'s' + i}><small>{e.period}</small><h3>{e.school}</h3><p>{[e.degree, e.score].filter(Boolean).join(', ')}</p></li>
          ))}
        </ol>
        {awards.length > 0 && (
          <>
            <h2>Achievements</h2>
            <div className="c-grid">
              {awards.map((a, i) => (
                <Reveal key={i} className="c-box"><h3>{a.title}</h3><p>{a.detail}</p></Reveal>
              ))}
            </div>
          </>
        )}
      </section>

      <footer id="c-contact">
        <h2>Let's work together</h2>
        {data.location && <p>Based in {data.location}</p>}
        <div className="c-buttons">
          {contactLinks(data).map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      </footer>
      <ProjectDialog project={open} onClose={close} />
    </main>
  )
}
