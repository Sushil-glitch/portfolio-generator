import { Link } from 'react-router-dom'
import type { Template } from '../templates/registry'

/** Portfolio template card with window chrome, persona details, and quick-preview action. */
export default function TemplateCard({
  t,
  featured = false,
  onQuickPreview,
}: {
  t: Template
  featured?: boolean
  onQuickPreview: (t: Template) => void
}) {
  return (
    <article className={`tcard${featured ? ' tcard-featured' : ''}`}>
      <div className="tcard-media">
        <div className="tcard-bar" aria-hidden="true">
          <i /><i /><i />
          <span>folio.studio/{t.id}</span>
        </div>
        <Link to={`/preview/${t.id}`} className="tcard-shot" aria-label={`Open full screen preview of ${t.name}`}>
          <img src={`/thumbs/${t.id}-hero.jpg`} alt={`${t.name} (${t.kind}) portfolio preview`} width={768} height={960} loading={featured ? 'eager' : 'lazy'} />
          <span className="tcard-overlay">Open full screen ↗</span>
        </Link>
      </div>

      <div className="tcard-body">
        <div className="tcard-top">
          <h3>{t.name}</h3>
          <span className={`kind kind-${t.kind.toLowerCase()}`}>{t.kind}</span>
        </div>
        <p className="tcard-persona">{t.demo.name} · {t.demo.role}</p>
        <p className="tcard-pitch">{t.pitch}</p>
        <div className="tcard-skills" aria-label="Sample skills">
          {t.demo.skills.slice(0, 4).map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <small className="tcard-good">Best for: {t.goodFor}</small>
        <div className="tcard-actions">
          <Link to={`/build/${t.id}`} className="btn btn-ink">Use this design</Link>
          <button type="button" className="btn btn-line" onClick={() => onQuickPreview(t)}>Quick preview</button>
          <Link to={`/preview/${t.id}`} className="tcard-full">Full screen</Link>
        </div>
      </div>
    </article>
  )
}
