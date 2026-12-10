/**
 * The ONLY place that reads or writes portfolios.
 * To connect your backend, replace loadDraft / saveDraft with API calls.
 */
import { mina, type Portfolio } from './data'

const DRAFT_PREFIX = 'folio.draft.v5.'
const STUDENT_KEY = 'folio.student.v1'

/** Fill in anything missing or malformed so imported data can never crash a template. */
export function normalise(input: unknown, base: Portfolio = mina): Portfolio {
  const src = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const out: Record<string, unknown> = { ...base }
  for (const [key, schema] of Object.entries(mina)) {
    const value = src[key]
    if (typeof schema === 'string') {
      if (typeof value === 'string') out[key] = value
    } else if (Array.isArray(value)) {
      const first = (schema as unknown[])[0]
      out[key] =
        typeof first === 'string'
          ? value.filter((v) => typeof v === 'string')
          : value
              .filter((v) => v && typeof v === 'object')
              .map((v) => Object.fromEntries(Object.keys(first as object).map((k) => [k, typeof v[k] === 'string' ? v[k] : ''])))
    }
  }
  return out as Portfolio
}

export function saveStudentName(name: string) {
  try {
    const trimmed = name.trim()
    if (trimmed) localStorage.setItem(STUDENT_KEY, trimmed)
    else localStorage.removeItem(STUDENT_KEY)
  } catch {
    /* storage is blocked */
  }
}

function loadStudentName(): string {
  try {
    return localStorage.getItem(STUDENT_KEY)?.trim() || ''
  } catch {
    return ''
  }
}

/** The student's saved work for this design, or this design's sample with any typed name applied. */
export function loadDraft(fallback: Portfolio, templateId = 'mina'): Portfolio {
  try {
    const raw = localStorage.getItem(DRAFT_PREFIX + templateId)
    if (raw) return normalise(JSON.parse(raw), fallback)
  } catch {
    /* ignore malformed draft */
  }
  const studentName = loadStudentName()
  return studentName ? { ...fallback, name: studentName } : fallback
}

export function saveDraft(data: Portfolio, templateId = 'mina'): boolean {
  try {
    localStorage.setItem(DRAFT_PREFIX + templateId, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function clearDraft(templateId?: string) {
  try {
    if (templateId) localStorage.removeItem(DRAFT_PREFIX + templateId)
    else {
      Object.keys(localStorage).forEach((k) => k.startsWith(DRAFT_PREFIX) && localStorage.removeItem(k))
      localStorage.removeItem(STUDENT_KEY)
    }
  } catch {
    /* storage is blocked, so there is nothing to clear */
  }
}

const toBase64Url = (bytes: Uint8Array) => {
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const fromBase64Url = (code: string) => {
  const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(bin, (c) => c.charCodeAt(0))
}

/** Share links keep the whole portfolio in the URL, so no server is needed. */
export async function encodeShare(data: Portfolio): Promise<string> {
  // Uploaded pictures are too big for a URL, so only addresses are kept
  const json = JSON.stringify(data, (_, v) => (typeof v === 'string' && v.startsWith('data:') ? '' : v))
  if (typeof CompressionStream !== 'undefined') {
    const stream = new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))
    return toBase64Url(new Uint8Array(await new Response(stream).arrayBuffer()))
  }
  return `u.${toBase64Url(new TextEncoder().encode(json))}`
}

export async function decodeShare(code: string): Promise<Portfolio> {
  if (!code) throw new Error('empty link')
  if (code.startsWith('u.')) {
    const json = new TextDecoder().decode(fromBase64Url(code.slice(2)))
    return normalise(JSON.parse(json))
  }
  if (typeof DecompressionStream === 'undefined') throw new Error('gzip unsupported')
  const bytes = fromBase64Url(code)
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  return normalise(JSON.parse(await new Response(stream).text()))
}

/** Only allow web links, so a shared portfolio cannot carry a script URL. */
export function safeUrl(url: string): string | undefined {
  const t = url.trim()
  if (!t) return undefined
  if (/^https?:\/\//i.test(t)) return t
  return /^[a-z][a-z0-9+.-]*:/i.test(t) ? undefined : `https://${t}`
}

/** Pictures may be bundled files, web addresses or uploads, nothing else. */
export const imageUrl = (src: string): string | undefined => (src.startsWith('data:image/') || /^\/img\/[\w.-]+$/.test(src) ? src : safeUrl(src))
