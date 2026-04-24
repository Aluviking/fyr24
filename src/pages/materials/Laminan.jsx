import { materials } from '../../data/materials'
import MaterialPage from '../../components/MaterialPage'

const material = materials.find(m => m.id === 'laminan')

export default function Laminan() {
  return <MaterialPage material={material} />
}
