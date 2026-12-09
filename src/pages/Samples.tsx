import Nav from '../components/Nav'
import TemplateCard from '../components/TemplateCard'
import { templates } from '../templates/registry'

export default function Samples() {
  return (
    <div className="samples">
      <Nav />
      <main>
        <h1>Sample portfolios</h1>
        <p>Four 3D designs and one 2D design. Preview any of them full screen, then fill it with your own work.</p>
        <div className="grid">
          {templates.map((t) => (
            <TemplateCard key={t.id} t={t} />
          ))}
        </div>
      </main>
    </div>
  )
}
