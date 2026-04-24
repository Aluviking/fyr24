import { materials } from '../../data/materials'
import MaterialPage from '../../components/MaterialPage'

const material = materials.find(m => m.id === 'fundermax')

export default function Fundermax() {
  return <MaterialPage material={material} />
}
