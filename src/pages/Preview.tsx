import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTemplate } from '../templates/registry'
import PortfolioView from '../templates/PortfolioView'

export default function Preview() {
  const template = getTemplate(useParams().id)
  useEffect(() => {
    const before = document.title
    document.title = template.title
    window.scrollTo(0, 0)
    return () => void (document.title = before)
  }, [template])
  return (
    <>
      <PortfolioView key={template.id} template={template} data={template.demo} />
      <div className="dock">
        <Link to="/samples" className="btn btn-line">All samples</Link>
        <Link to={`/build/${template.id}`} className="btn btn-sun">Use this design</Link>
      </div>
    </>
  )
}
