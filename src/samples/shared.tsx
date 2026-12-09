import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import type { Portfolio, Project } from '../lib/data'
import { imageUrl, safeUrl } from '../lib/storage'
import { BACKUP } from './mina/assets'
import './dialog.css'

// Scroll in place so the page address (which holds shared data) is left alone
export const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export function contactLinks(d: Portfolio): [string, string][] {
  return [
    ['Email', d.email ? `mailto:${d.email}` : undefined],
    ['Phone', d.phone ? `tel:${d.phone.replace(/[^+\d]/g, '')}` : undefined],
    ['GitHub', safeUrl(d.github)],
    ['LinkedIn', safeUrl(d.linkedin)],
  ].filter((l): l is [string, string] => Boolean(l[1]))
}

/** Details window, so every project can be opened even without a live link. */
export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus?.()
    }
  }, [project, onClose])
  const images = project ? [project.img3, project.img1, project.img2].map(imageUrl).filter(Boolean) : []
  const link = project && safeUrl(project.link)
  return (
    <AnimatePresence>
      {project && (
        <motion.div className="dlg" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()} initial={{ y: 60, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40 }}>
            <button autoFocus onClick={onClose}>Close</button>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <small>{[project.category, project.tags].filter(Boolean).join(' | ')}</small>
            {link && <a href={link} target="_blank" rel="noreferrer">Open live project</a>}
            {images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${project.title} picture ${i + 1}`}
                onError={(e) => {
                  const backup = BACKUP[src!]
                  if (backup && !e.currentTarget.src.endsWith(backup)) e.currentTarget.src = backup
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
