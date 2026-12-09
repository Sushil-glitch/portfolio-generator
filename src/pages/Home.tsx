import { motion, useScroll, useTransform } from 'motion/react'
import { lazy, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import Stage from '../components/Stage'
import { getTemplate, templates, type Template } from '../templates/registry'
import { loadDraft, saveDraft } from '../lib/storage'

const Deck = lazy(() => import('../scenes/Deck'))

const roles = ['Web developers', 'UI designers', 'Data analysts', 'Game makers', 'ML students', 'Robotics teams', 'Researchers', 'App builders']

function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span className="word" key={i}>
          <motion.span initial={{ y: '110%', rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ delay: delay + i * 0.08, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
            {w}
          </motion.span>{' '}
        </span>
      ))}
    </>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const nav = useNavigate()
  const [name, setName] = useState('')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const copyOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0])
  const copyY = useTransform(scrollYProgress, [0, 0.22], [0, -80])
  const copyVis = useTransform(scrollYProgress, (v) => (v > 0.23 ? 'hidden' : 'visible'))
  const ringOpacity = useTransform(scrollYProgress, [0.42, 0.6], [0, 1])

  const start = (id = 'mina') => {
    if (name.trim()) saveDraft({ ...loadDraft(getTemplate(id).demo), name: name.trim() })
    nav(`/build/${id}`)
  }

  return (
    <section className="hero" ref={ref}>
      <div className="hero-pin">
        <Stage>
          <Deck name={name} progress={scrollYProgress} onPick={start} />
        </Stage>
        <motion.div className="hero-copy" style={{ opacity: copyOpacity, y: copyY, visibility: copyVis }}>
          <h1><Words text="Your work deserves a world of its own" /></h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            Build a 3D portfolio website for internships and placements. No code needed.
          </motion.p>
          <motion.form
            className="namebar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            onSubmit={(e) => {
              e.preventDefault()
              start()
            }}
          >
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" aria-label="Your name" maxLength={28} />
            <button className="btn btn-sun">Create portfolio</button>
          </motion.form>
          <Link to="/samples" className="quiet-link">See the samples</Link>
        </motion.div>
        <motion.div className="ring-copy" style={{ opacity: ringOpacity }}>
          <h2>3D and 2D, ready to use</h2>
          <p>Click any card to make it yours.</p>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="marquee" aria-label={`Made for ${roles.join(', ')}`}>
      {[0, 1].map((row) => (
        <div className={`marquee-row row-${row}`} key={row} aria-hidden="true">
          <div>
            {[...roles, ...roles].map((r, i) => (
              <span key={i}>{r}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function FlipCard({ t }: { t: Template }) {
  const [flipped, setFlipped] = useState(false)
  const toggle = () => setFlipped((f) => !f)

  return (
    <div className={`flip-card${flipped ? ' is-flipped' : ''}`}>
      <div
        className="flip-inner"
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${t.name} (${t.kind}) sample card. ${flipped ? 'Showing output details. Activate to flip front.' : 'Activate to flip and view output.'}`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            toggle()
          }
        }}
      >
        <div className="flip-face flip-front">
          <div className="flip-shot">
            <img src={`/thumbs/${t.id}-hero.jpg`} alt={`${t.name} portfolio preview`} width={768} height={960} loading="lazy" />
            <span className="flip-badge">{t.kind}</span>
          </div>
          <div className="flip-meta">
            <div>
              <h3>{t.name}</h3>
              <p>{t.demo.role}</p>
            </div>
            <span className="flip-hint">Click to flip</span>
          </div>
        </div>

        <div className="flip-face flip-back">
          <div className="flip-back-top">
            <span className="flip-badge">{t.kind} Output</span>
            <span className="flip-hint">Flip back</span>
          </div>
          <h3>{t.demo.name}</h3>
          <p className="flip-role">{t.demo.role} · {t.demo.location}</p>
          <p className="flip-pitch">{t.pitch}</p>
          <div className="flip-tags">
            {t.demo.skills.slice(0, 4).map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <small className="flip-good">Best for: {t.goodFor}</small>
          <div className="flip-actions" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
            <Link to={`/preview/${t.id}`} className="btn btn-sun">Live output</Link>
            <Link to={`/build/${t.id}`} className="btn btn-line">Use design</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function Works() {
  return (
    <section className="works" id="works">
      <div className="works-head">
        <div>
          <span className="works-eyebrow">Our works &amp; samples</span>
          <h2>Click any card to flip &amp; inspect the output</h2>
        </div>
        <Link to="/samples" className="btn btn-ink">View all samples</Link>
      </div>
      <div className="works-grid">
        {templates.map((t) => (
          <FlipCard key={t.id} t={t} />
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="home">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Works />
        <section className="finale">
          <motion.h2 initial={{ scale: 0.7, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 90, damping: 14 }}>
            Placement season will not wait
          </motion.h2>
          <p>Start with a sample and make it yours tonight.</p>
          <div>
            <Link to="/build/mina" className="btn btn-ink">Create portfolio</Link>
            <Link to="/samples" className="btn btn-line">See the samples</Link>
          </div>
        </section>
      </main>
      <footer className="foot">FOLIO.STUDIO is a student project.</footer>
    </div>
  )
}
