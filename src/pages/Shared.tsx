import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import type { Portfolio } from '../lib/data'
import { decodeShare } from '../lib/storage'
import { getTemplate } from '../templates/registry'
import PortfolioView from '../templates/PortfolioView'

export default function Shared() {
  const { id } = useParams()
  const { hash } = useLocation()
  const [data, setData] = useState<Portfolio | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    setFailed(false)
    decodeShare(hash.slice(1)).then(
      (next) => alive && setData(next),
      () => alive && setFailed(true),
    )
    return () => {
      alive = false
    }
  }, [hash])

  useEffect(() => {
    if (!data) return
    const before = document.title
    document.title = data.name ? `${data.name} -- Portfolio` : getTemplate(id).title
    return () => void (document.title = before)
  }, [data, id])

  if (failed)
    return (
      <div className="notice">
        <h1>This link is incomplete</h1>
        <p>Ask the owner to copy the share link again.</p>
        <Link to="/" className="btn btn-ink">Go to FOLIO.STUDIO</Link>
      </div>
    )
  return data ? <PortfolioView template={getTemplate(id)} data={data} /> : <div className="notice">Opening portfolio…</div>
}
