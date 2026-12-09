import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { lazy, Suspense, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import LiveFrame from '../components/LiveFrame'
import Stage from '../components/Stage'
import { cards } from '../lib/cards'
import { getTemplate } from '../templates/registry'
import { loadDraft, saveDraft } from '../lib/storage'

const Deck = lazy(() => import('../scenes/Deck'))

const steps = [
  ['Try a sample', 'Open one full screen and play with it before you commit.'],
  ['Add your work', 'Type your story and add your projects. The page updates as you type.'],
  ['Share one link', 'Copy a link and put it on your resume or LinkedIn profile.'],
]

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

function Steps() {
  const ref = useRef<HTMLElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.max(0, Math.min(2, Math.floor(v * 3)))
    if (next === step) return
    setStep(next)
    // Move the live sample to a matching section without scrolling the outer page
    const page = frame.current?.contentDocument
    const targetId = ['', 'm-about', 'm-projects'][next]
    const target = targetId ? page?.getElementById(targetId) : null
    frame.current?.contentWindow?.scrollTo({ top: target ? target.offsetTop : 0, behavior: 'smooth' })
  })

  return (
    <section className="steps" ref={ref}>
      <div className="steps-pin">
        <div>
          <h2>From blank page to live link</h2>
          <ol>
            {steps.map(([title, text], i) => (
              <li key={title} className={i === step ? 'on' : ''}>
                <b>{i + 1}</b>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="device">
          <div className="device-bar"><i /><i /><i /><span>your-portfolio</span></div>
          <div className="device-screen">
            <LiveFrame ref={frame} src="/frame/mina?demo" title="Mina sample portfolio" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Reel() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => `calc(${-v * 100}% + ${v * 100}vw)`)
  return (
    <section className="reel" ref={ref}>
      <div className="reel-pin">
        <h2>Keep scrolling to tour the samples</h2>
        <motion.div className="reel-track" style={{ x }}>
          {cards.map((c) => (
            <Link to={`/preview/${c.id}`} key={c.src} className="reel-item" style={{ background: '#1a1740' }}>
              <img src={c.src} alt={c.title} width={768} height={960} loading="lazy" />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Link>
          ))}
        </motion.div>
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
        <Steps />
        <Reel />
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
