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
    setFailed(false)
    decodeShare(hash.slice(1)).then(setData, () => setFailed(true))
  }, [hash])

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
