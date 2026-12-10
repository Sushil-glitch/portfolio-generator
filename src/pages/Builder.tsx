import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import type { Portfolio } from '../lib/data'
import { clearDraft, encodeShare, loadDraft, normalise, saveDraft } from '../lib/storage'
import { getTemplate, templates } from '../templates/registry'
import LiveFrame from '../components/LiveFrame'

const tabs = ['About you', 'Projects', 'Skills', 'Journey', 'Backup'] as const

function Field({ label, value, onChange, area }: { label: string; value: string; onChange: (v: string) => void; area?: boolean }) {
  return (
    <label className="field">
      <span>{label}</span>
      {area ? <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} /> : <input value={value} onChange={(e) => onChange(e.target.value)} />}
    </label>
  )
}

function List<T extends Record<string, string>>({ items, blank, noun, fields, onChange }: { items: T[]; blank: T; noun: string; fields: [keyof T & string, string, boolean?][]; onChange: (v: T[]) => void }) {
  return (
    <>
      {items.map((item, i) => (
        <fieldset key={i}>
          <legend>{noun} {i + 1}</legend>
          {fields.map(([key, label, area]) => (
            <Field key={key} label={label} area={area} value={item[key]} onChange={(v) => onChange(items.map((x, j) => (j === i ? { ...x, [key]: v } : x)))} />
          ))}
          <button type="button" className="remove" onClick={() => onChange(items.filter((_, j) => j !== i))}>Remove {noun.toLowerCase()}</button>
        </fieldset>
      ))}
      <button type="button" className="btn btn-line" onClick={() => onChange([...items, blank])}>Add {noun.toLowerCase()}</button>
    </>
  )
}

/** Shrink uploads so they fit in browser storage. */
async function resize(file: File, max = 900): Promise<string> {
  const img = await createImageBitmap(file)
  try {
    const scale = Math.min(1, max / Math.max(img.width, img.height))
    const c = document.createElement('canvas')
    c.width = Math.max(1, Math.round(img.width * scale))
    c.height = Math.max(1, Math.round(img.height * scale))
    const g = c.getContext('2d')
    if (!g) throw new Error('canvas unavailable')
    // Keep transparency for cut-out portraits
    g.drawImage(img, 0, 0, c.width, c.height)
    return c.toDataURL('image/webp', 0.78)
  } finally {
    img.close()
  }
}

function Picture({ label, value, onChange, onError }: { label: string; value: string; onChange: (v: string) => void; onError: () => void }) {
  return (
    <div className="field">
      <span>{label}</span>
      <div className="row">
        <label className="btn btn-line">
          {value ? 'Replace picture' : 'Upload picture'}
          <input type="file" accept="image/*" hidden onChange={(e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (file) resize(file).then(onChange, onError)
          }} />
        </label>
        {value && <button type="button" className="remove" onClick={() => onChange('')}>Remove</button>}
      </div>
    </div>
  )
}

export default function Builder() {
  const template = getTemplate(useParams().id)
  const frame = useRef<HTMLIFrameElement>(null)
  const [device, setDevice] = useState<'Desktop' | 'Phone'>('Desktop')
  const [data, setData] = useState<Portfolio>(() => loadDraft(template.demo, template.id))
  const nav = useNavigate()
  const edited = useRef(false)
  const [skills, setSkills] = useState(() => data.skills.join(', '))
  const [tab, setTab] = useState<(typeof tabs)[number]>('About you')
  const [saved, setSaved] = useState(true)
  const [toast, setToast] = useState('')
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit')

  // Keep the preview window in step with the form
  const latest = useRef(data)
  latest.current = data
  const send = () => frame.current?.contentWindow?.postMessage({ type: 'folio-data', data: latest.current }, location.origin)
  useEffect(() => {
    send()
  }, [data])
  useEffect(() => {
    const ready = (e: MessageEvent) => e.origin === location.origin && e.data?.type === 'folio-ready' && send()
    window.addEventListener('message', ready)
    return () => window.removeEventListener('message', ready)
  }, [])

  useEffect(() => {
    // Nothing is saved until the student changes something, so each design keeps its own sample
    if (edited.current) setSaved(saveDraft(data, template.id))
  }, [data, template.id])
  // Switching designs loads that design's own draft (or sample + typed student name)
  useEffect(() => {
    edited.current = false
    const next = loadDraft(template.demo, template.id)
    setData(next)
    setSkills(next.skills.join(', '))
    send()
  }, [template])
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 3200)
    return () => clearTimeout(id)
  }, [toast])

  const set = <K extends keyof Portfolio>(key: K, value: Portfolio[K]) => {
    edited.current = true
    setData((d) => ({ ...d, [key]: value }))
  }
  const replace = (next: Portfolio) => {
    edited.current = true
    setData(next)
    setSkills(next.skills.join(', '))
  }
  function reset() {
    if (!confirm('Replace everything with the sample content?')) return
    clearDraft(template.id)
    edited.current = false
    setSaved(true)
    setData(template.demo)
    setSkills(template.demo.skills.join(', '))
  }
  const setProject = (i: number, key: string, v: string) => set('projects', data.projects.map((p, j) => (j === i ? { ...p, [key]: v } : p)))
  const badImage = () => setToast('That picture could not be read. Try a JPG or PNG.')

  async function share() {
    let url: string
    try {
      url = `${location.origin}/p/${template.id}#${await encodeShare(data)}`
    } catch {
      setToast('Could not create share link in this browser.')
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setToast(JSON.stringify(data).includes('data:image') ? 'Link copied. Uploaded pictures are not included in links.' : 'Link copied')
    } catch {
      window.prompt('Copy your link', url)
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'portfolio.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function restore(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const parsed = JSON.parse(await file.text())
      if (!parsed || typeof parsed.name !== 'string') throw new Error('not a backup')
      replace(normalise(parsed, template.demo))
      setToast('Backup restored')
    } catch {
      setToast('That file could not be read. Choose a portfolio.json backup.')
    }
  }

  return (
    <div className={`builder show-${mobileView}`}>
      <header className="builder-bar">
        <Link to="/" className="brand">FOLIO<i />STUDIO</Link>
        <span role="status">{saved ? 'Saved on this device' : 'Not saved: browser storage is full or blocked'}</span>
        <button className="btn btn-line mobile-only" onClick={() => setMobileView(mobileView === 'edit' ? 'preview' : 'edit')}>
          {mobileView === 'edit' ? 'Preview' : 'Edit'}
        </button>
        <button className="btn btn-sun" onClick={share}>Copy share link</button>
      </header>

      <aside className="panel">
        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={t === tab} onClick={() => setTab(t)}>
              {t}
              {t === tab && <motion.i layoutId="tab" />}
            </button>
          ))}
        </div>
        <motion.div key={tab} className="panel-body" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }}>
          {tab === 'About you' && (
            <>
              <label className="field">
                <span>Design</span>
                <select value={template.id} onChange={(e) => nav(`/build/${e.target.value}`, { replace: true })}>
                  {templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.kind})</option>)}
                </select>
              </label>
              <Field label="Name (your first name appears in the big heading)" value={data.name} onChange={(v) => set('name', v)} />
              <Field label="Your role (e.g. Web developer)" value={data.role} onChange={(v) => set('role', v)} />
              <Field label="Short line under your name" area value={data.headline} onChange={(v) => set('headline', v)} />
              <Field label="About you" area value={data.about} onChange={(v) => set('about', v)} />
              <Field label="Email for the contact buttons" value={data.email} onChange={(v) => set('email', v)} />
              <Field label="Phone (optional, visible to anyone with your link)" value={data.phone} onChange={(v) => set('phone', v)} />
              <Field label="City" value={data.location} onChange={(v) => set('location', v)} />
              <Field label="GitHub link" value={data.github} onChange={(v) => set('github', v)} />
              <Field label="LinkedIn link" value={data.linkedin} onChange={(v) => set('linkedin', v)} />
              <label className="choice">
                <input type="radio" name="portrait" checked={data.portrait !== 'photo'} onChange={() => set('portrait', 'character')} />
                Design's own artwork
              </label>
              <label className="choice">
                <input type="radio" name="portrait" checked={data.portrait === 'photo'} onChange={() => set('portrait', 'photo')} />
                My own photo
              </label>
              {data.portrait === 'photo' && <Picture label="Your photo" value={data.photo} onChange={(v) => set('photo', v)} onError={badImage} />}
            </>
          )}
          {tab === 'Projects' && (
            <>
              <p className="hint">Replace the sample titles and pictures with your own work.</p>
              {data.projects.map((p, i) => (
                <fieldset key={i}>
                  <legend>Project {i + 1}</legend>
                  <Field label="Title" value={p.title} onChange={(v) => setProject(i, 'title', v)} />
                  <Field label="Type (Personal, College, Client)" value={p.category} onChange={(v) => setProject(i, 'category', v)} />
                  <Field label="What it does" area value={p.description} onChange={(v) => setProject(i, 'description', v)} />
                  <Field label="Tools used" value={p.tags} onChange={(v) => setProject(i, 'tags', v)} />
                  <Field label="Link" value={p.link} onChange={(v) => setProject(i, 'link', v)} />
                  <Picture label="Top left picture" value={p.img1} onChange={(v) => setProject(i, 'img1', v)} onError={badImage} />
                  <Picture label="Bottom left picture" value={p.img2} onChange={(v) => setProject(i, 'img2', v)} onError={badImage} />
                  <Picture label="Tall picture" value={p.img3} onChange={(v) => setProject(i, 'img3', v)} onError={badImage} />
                  <button type="button" className="remove" onClick={() => set('projects', data.projects.filter((_, j) => j !== i))}>Remove project</button>
                </fieldset>
              ))}
              <button type="button" className="btn btn-line" onClick={() => set('projects', [...data.projects, { title: 'New project', category: 'Personal', description: '', tags: '', link: '', img1: '', img2: '', img3: '' }])}>Add project</button>
            </>
          )}
          {tab === 'Skills' && (
            <>
              <label className="field">
                <span>Skills, separated by commas</span>
                <textarea rows={3} value={skills} onChange={(e) => {
                  setSkills(e.target.value)
                  set('skills', e.target.value.split(',').map((x) => x.trim()).filter(Boolean))
                }} />
              </label>
              <List noun="Service" items={data.services} blank={{ name: '', description: '' }} onChange={(v) => set('services', v)}
                fields={[['name', 'What you offer'], ['description', 'Description', true]]} />
            </>
          )}
          {tab === 'Journey' && (
            <>
              <List noun="Role" items={data.experience} blank={{ role: '', org: '', period: '', detail: '' }} onChange={(v) => set('experience', v)}
                fields={[['role', 'Role'], ['org', 'Organisation'], ['period', 'When'], ['detail', 'What you did', true]]} />
              <List noun="Course" items={data.education} blank={{ school: '', degree: '', period: '', score: '' }} onChange={(v) => set('education', v)}
                fields={[['school', 'College or school'], ['degree', 'Degree'], ['period', 'Years'], ['score', 'CGPA or percentage']]} />
              <List noun="Achievement" items={data.awards} blank={{ title: '', detail: '' }} onChange={(v) => set('awards', v)}
                fields={[['title', 'Title'], ['detail', 'Detail', true]]} />
            </>
          )}
          {tab === 'Backup' && (
            <>
              <div className="row">
                <button className="btn btn-line" onClick={download}>Download backup</button>
                <label className="btn btn-line">Restore backup<input type="file" accept="application/json" onChange={restore} hidden /></label>
              </div>
              <button className="remove" onClick={reset}>Reset to sample content</button>
            </>
          )}
        </motion.div>
      </aside>

      <div className="canvas-frame">
        <div className="views">
          {(['Desktop', 'Phone'] as const).map((d) => (
            <button key={d} aria-pressed={d === device} onClick={() => setDevice(d)}>{d}</button>
          ))}
        </div>
        <div className="fit">
          <LiveFrame ref={frame} src={`/frame/${template.id}`} title="Your portfolio preview" width={device === 'Phone' ? 390 : 1280} center />
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="alert" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
