import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'motion/react'
import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { mina, type Portfolio, type Project } from '../../lib/data'
import { imageUrl } from '../../lib/storage'
import { BACKUP, DECOR, GIFS } from './assets'
import { contactLinks, go, ProjectDialog } from '../shared'
import '@fontsource/kanit/300.css'
import '@fontsource/kanit/400.css'
import '@fontsource/kanit/500.css'
import '@fontsource/kanit/600.css'
import '@fontsource/kanit/900.css'
import Portrait from './Portrait'
import './mina.css'

function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, className, style }: { children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </motion.div>
  )
}

/** Swaps in a local picture if the address does not load, so no box is ever left empty. */
const Img = ({ src, className, lazy = true }: { src: string; className?: string; lazy?: boolean }) => (
  <img
    className={className}
    src={src}
    alt=""
    loading={lazy ? 'lazy' : undefined}
    onError={(e) => {
      const backup = BACKUP[src]
      if (backup && !e.currentTarget.src.endsWith(backup)) e.currentTarget.src = backup
    }}
  />
)

const ContactButton = () => (
  <button className="m-contact contact-btn" onClick={go('m-contact')}>Contact Me</button>
)

function Hero({ data }: { data: Portfolio }) {
  const first = data.name.trim().split(/\s+/)[0] || 'there'
  const text = `Hi, i’m ${first.toLowerCase()}`
  // Measure the heading and shrink it only if a long name would not fit on one line
  const word = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const span = word.current!
    const h1 = span.parentElement!
    const fit = () => {
      if (!span.offsetWidth) return
      h1.style.setProperty('--fit', '1')
      h1.style.setProperty('--fit', String(Math.min(1, (h1.clientWidth - 24) / span.offsetWidth)))
    }
    fit()
    document.fonts.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [text])
  const photo = data.portrait === 'photo' ? imageUrl(data.photo) : undefined
  return (
    <section className="m-hero">
      <FadeIn y={-20}>
        <nav className="m-nav">
          <button onClick={go('m-about')}>About</button>
          <button onClick={go('m-services')}>Services</button>
          <button onClick={go('m-projects')}>Projects</button>
          <button onClick={go('m-contact')}>Contact</button>
        </nav>
      </FadeIn>
      <div className="m-clip">
        <FadeIn delay={0.15} y={40}>
          <h1><span ref={word} className="hero-heading">{text}</span></h1>
        </FadeIn>
      </div>
      {data.portrait === 'photo' ? (
        photo && (
          <div className="m-photo-wrap">
            <img className="m-photo portrait-in" src={photo} alt={data.name} />
          </div>
        )
      ) : (
        <Portrait />
      )}
      <div className="m-bottom">
        <FadeIn delay={0.35} y={20}><p>{data.headline}</p></FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
      </div>
    </section>
  )
}

function Marquee({ images }: { images: string[] }) {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const xForward = useTransform(scrollYProgress, [0, 1], [-200, 320])
  const xReverse = useTransform(scrollYProgress, [0, 1], [200, -320])

  const half = images.length === 21 ? 11 : Math.ceil(images.length / 2)
  const rows = [images.slice(0, half), images.slice(half)]
  return (
    <section className="m-marquee" ref={ref}>
      {rows.map((row, r) => {
        if (!row.length) return null
        // A student with only a few pictures still needs a full row
        const filled = Array.from({ length: Math.max(row.length, 8) }, (_, i) => row[i % row.length])
        return (
          <motion.div key={r} className="m-row" style={still ? undefined : { x: r ? xReverse : xForward }}>
            {[...filled, ...filled, ...filled].map((src, i) => (
              <Img key={i} src={src} />
            ))}
          </motion.div>
        )
      })}
    </section>
  )
}

function Char({ char, progress, range }: { char: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <span className="m-char">
      <span className="m-ghost">{char}</span>
      <motion.span style={{ opacity }}>{char}</motion.span>
    </span>
  )
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  let n = 0
  return (
    <p ref={ref} className="m-story" aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="m-word">
            {[...word].map((c, i) => {
              const at = n++
              return <Char key={i} char={c} progress={scrollYProgress} range={[at / text.length, (at + 1) / text.length]} />
            })}
          </span>{' '}
          {void n++}
        </span>
      ))}
    </p>
  )
}

function About({ data }: { data: Portfolio }) {
  const places = ['tl', 'bl', 'tr', 'br']
  const delays = [0.1, 0.25, 0.15, 0.3]
  return (
    <section className="m-about" id="m-about">
      {DECOR.map((src, i) => (
        <FadeIn key={src} className={`m-decor m-${places[i]}`} delay={delays[i]} x={i < 2 ? -80 : 80} y={0} duration={0.9}>
          <Img src={src} />
        </FadeIn>
      ))}
      <div className="m-about-text">
        <FadeIn y={40}><h2 className="hero-heading m-title">About me</h2></FadeIn>
        <AnimatedText key={data.about} text={data.about} />
      </div>
      <ContactButton />
    </section>
  )
}

function Services({ data }: { data: Portfolio }) {
  return (
    <section className="m-services" id="m-services">
      <h2 className="m-title">Services</h2>
      <div>
        {data.services.filter((s) => s.name).map((s, i) => (
          <FadeIn key={i} delay={i * 0.1} className="m-service">
            <span className="m-num">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function Card({ project, index, total, progress, onOpen }: { project: Project; index: number; total: number; progress: MotionValue<number>; onOpen: () => void }) {
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.03])
  const shot = (src: string, cls: string) => (imageUrl(src) ? <Img className={cls} src={imageUrl(src)!} /> : <div className={`${cls} m-empty`} />)
  return (
    <div className="m-slot">
      <motion.article className="m-card" style={{ scale, '--i': index } as MotionStyle & { '--i': number }}>
        <header>
          <span className="m-num">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <span>{project.category}</span>
            <h3>{project.title}</h3>
          </div>
          <button className="m-live" onClick={onOpen}>Live Project</button>
        </header>
        <div className="m-shots">
          <div>
            {shot(project.img1, 'm-a')}
            {shot(project.img2, 'm-b')}
          </div>
          {shot(project.img3, 'm-c')}
        </div>
      </motion.article>
    </div>
  )
}

function Projects({ data }: { data: Portfolio }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const list = data.projects.filter((p) => p.title)
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])
  return (
    <section className="m-projects" id="m-projects">
      <h2 className="hero-heading m-title">Project</h2>
      <div ref={ref}>
        {list.map((p, i) => (
          <Card key={i} project={p} index={i} total={list.length} progress={scrollYProgress} onOpen={() => setOpen(p)} />
        ))}
      </div>
      <ProjectDialog project={open} onClose={close} />
    </section>
  )
}

function Journey({ data }: { data: Portfolio }) {
  const items = [
    ...data.experience.filter((e) => e.role || e.org).map((e) => ({ when: e.period, title: [e.role, e.org].filter(Boolean).join(', '), text: e.detail })),
    ...data.education.filter((e) => e.school).map((e) => ({ when: e.period, title: e.school, text: [e.degree, e.score].filter(Boolean).join(', ') })),
    ...data.awards.filter((a) => a.title).map((a) => ({ when: 'Achievement', title: a.title, text: a.detail })),
  ]
  return (
    <section className="m-journey">
      {data.skills.length > 0 && (
        <>
          <FadeIn y={40}><h2 className="hero-heading m-title">Skills</h2></FadeIn>
          <ul className="m-skills">
            {data.skills.map((s, i) => (
              <motion.li key={s + i} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05, type: 'spring' }} whileHover={{ y: -8, rotate: i % 2 ? 4 : -4 }}>{s}</motion.li>
            ))}
          </ul>
        </>
      )}
      {items.length > 0 && (
        <>
          <FadeIn y={40}><h2 className="hero-heading m-title">Journey</h2></FadeIn>
          <ol className="m-timeline">
            {items.map((x, i) => (
              <li key={i}>
                <FadeIn x={-40} y={0}>
                  <small>{x.when}</small>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  )
}

function Contact({ data }: { data: Portfolio }) {
  return (
    <footer className="m-end" id="m-contact">
      <FadeIn y={40}><h2 className="hero-heading m-title">Let's talk</h2></FadeIn>
      {data.location && <p>Based in {data.location}</p>}
      <div>
        {contactLinks(data).map(([label, href]) => (
          <a key={label} className="m-live" href={href} target="_blank" rel="noreferrer">{label}</a>
        ))}
      </div>
      {data.email && <a className="m-mail" href={`mailto:${data.email}`}>{data.email}</a>}
    </footer>
  )
}

export default function Mina({ data }: { data: Portfolio }) {
  const shots = data.projects.flatMap((p) => [p.img1, p.img2, p.img3]).filter(Boolean)
  // While the sample pictures are untouched, show the brief's 21 GIFs; after that, the student's own work
  const sampleShots = new Set(mina.projects.flatMap((p) => [p.img1, p.img2, p.img3]))
  const reel = shots.every((x) => sampleShots.has(x)) ? GIFS : [...new Set(shots)].map(imageUrl).filter((x): x is string => Boolean(x))
  return (
    <main className="mina">
      <Hero data={data} />
      {reel.length > 0 && <Marquee images={reel} />}
      <About data={data} />
      <Services data={data} />
      <Projects data={data} />
      <Journey data={data} />
      <Contact data={data} />
    </main>
  )
}
