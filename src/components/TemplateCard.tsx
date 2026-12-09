import { motion, useMotionValue, useSpring } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Template } from '../templates/registry'
import LiveFrame from './LiveFrame'

/** A sample window that shows a fast poster first and mounts the live iframe on hover/focus. */
export default function TemplateCard({ t }: { t: Template }) {
  const [live, setLive] = useState(false)
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 })
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 })
  return (
    <motion.div className="tcard" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
      <motion.div
        className="tcard-shot"
        style={{ rotateX: rx, rotateY: ry, background: '#0c0c0c' }}
        onPointerEnter={() => setLive(true)}
        onFocus={() => setLive(true)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12)
        }}
        onPointerLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
      >
        <img src={`/thumbs/${t.id}-hero.jpg`} alt={`${t.name} sample`} loading="lazy" />
        {live && <LiveFrame src={`/frame/${t.id}?demo`} title={`${t.name} sample`} />}
        <Link to={`/preview/${t.id}`} aria-label={`Preview ${t.name}`} />
      </motion.div>
      <h3>{t.name}<span className="kind">{t.kind}</span></h3>
      <p>{t.pitch}</p>
      <small>Good for: {t.goodFor}</small>
      <div className="tcard-actions">
        <Link to={`/build/${t.id}`} className="btn btn-ink">Use this design</Link>
        <Link to={`/preview/${t.id}`} className="btn btn-line">Preview</Link>
      </div>
    </motion.div>
  )
}
