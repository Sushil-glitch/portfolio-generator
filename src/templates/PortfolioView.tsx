import type { Portfolio } from '../lib/data'
import Classic from '../samples/classic/Classic'
import Mina from '../samples/mina/Mina'
import type { Template } from './registry'

export default function PortfolioView({ template, data }: { template: Template; data: Portfolio }) {
  return template.id === 'mina' ? <Mina data={data} /> : <Classic data={data} variant={template.id} />
}
