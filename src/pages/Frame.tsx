import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import type { Portfolio } from '../lib/data'
import { normalise } from '../lib/storage'
import { getTemplate } from '../templates/registry'
import PortfolioView from '../templates/PortfolioView'

/** The page shown inside preview windows. The builder sends it the draft. */
export default function Frame() {
  const template = getTemplate(useParams().id)
  const demo = useSearchParams()[0].has('demo')
  const [data, setData] = useState<Portfolio | null>(demo ? template.demo : null)

  useEffect(() => {
    if (demo) return
    const receive = (e: MessageEvent) => {
      if (e.origin === location.origin && e.data?.type === 'folio-data') setData(normalise(e.data.data, template.demo))
    }
    window.addEventListener('message', receive)
    window.parent.postMessage({ type: 'folio-ready' }, location.origin)
    return () => window.removeEventListener('message', receive)
  }, [demo, template])

  return data ? <PortfolioView template={template} data={data} /> : null
}
