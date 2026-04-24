import { materials } from '../../data/materials'
import MaterialPage from '../../components/MaterialPage'

const material = materials.find(m => m.id === 'vidrio-crudo')

export default function VidrioCreudo() {
  return <MaterialPage material={material} />
}
