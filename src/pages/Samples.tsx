import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import LiveFrame from '../components/LiveFrame'
import Nav from '../components/Nav'
import TemplateCard from '../components/TemplateCard'
import { templates, type Template } from '../templates/registry'

type Filter = 'ALL' | '3D' | '2D'

const counts: Record<Filter, number> = {
  ALL: templates.length,
  '3D': templates.filter((t) => t.kind === '3D').length,
  '2D': templates.filter((t) => t.kind === '2D').length,
}

export default function Samples() {
  const [filter, setFilter] = useState<Filter>('ALL')
  const [quick, setQuick] = useState<Template | null>(null)
  const [device, setDevice] = useState<'Desktop' | 'Phone'>('Desktop')

  const visible = filter === 'ALL' ? templates : templates.filter((t) => t.kind === filter)

  useEffect(() => {
    if (!quick) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuick(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [quick])

  return (
    <div className="samples">
      <Nav />
      <main>
        <header className="samples-head">
          <div>
            <span className="works-eyebrow">Template gallery</span>
            <h1>Sample portfolios</h1>
            <p>
              Four interactive 3D designs and one fast 2D layout. Preview any template live,
              then customize it with your own projects and links in minutes.
            </p>
          </div>
          <div className="filter-bar" role="tablist" aria-label="Filter templates by type">
            {([
              ['ALL', 'All templates'],
              ['3D', '3D interactive'],
              ['2D', '2D fast'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                className={filter === key ? 'is-active' : ''}
                onClick={() => setFilter(key)}
              >
                {label} <span>{counts[key]}</span>
              </button>
            ))}
          </div>
        </header>

        <div className="grid">
          {visible.map((t, idx) => (
            <TemplateCard
              key={t.id}
              t={t}
              featured={filter === 'ALL' && idx === 0}
              onQuickPreview={(tpl) => {
                setDevice('Desktop')
                setQuick(tpl)
              }}
            />
          ))}
        </div>
      </main>

      <footer className="foot">FOLIO.STUDIO is a student project.</footer>

      <AnimatePresence>
        {quick && (
          <motion.div
            className="qmodal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuick(null)}
          >
            <motion.div
              className="qmodal"
              role="dialog"
              aria-modal="true"
              aria-label={`${quick.name} live preview`}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="qmodal-bar">
                <div>
                  <strong>{quick.name}</strong>
                  <span className={`kind kind-${quick.kind.toLowerCase()}`}>{quick.kind}</span>
                </div>
                <div className="views" role="group" aria-label="Preview viewport">
                  {(['Desktop', 'Phone'] as const).map((d) => (
                    <button key={d} type="button" aria-pressed={d === device} onClick={() => setDevice(d)}>
                      {d}
                    </button>
                  ))}
                </div>
                <div className="qmodal-actions">
                  <Link to={`/preview/${quick.id}`} className="btn btn-line">Full screen</Link>
                  <Link to={`/build/${quick.id}`} className="btn btn-sun">Use this design</Link>
                  <button type="button" className="qmodal-close" aria-label="Close preview" onClick={() => setQuick(null)}>
                    ✕
                  </button>
                </div>
              </div>
              <div className="qmodal-stage">
                <LiveFrame
                  key={`${quick.id}-${device}`}
                  src={`/frame/${quick.id}?demo`}
                  title={`${quick.name} live preview`}
                  width={device === 'Phone' ? 390 : 1280}
                  center
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
