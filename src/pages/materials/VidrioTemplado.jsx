import { materials } from '../../data/materials'
import MaterialPage from '../../components/MaterialPage'

const material = materials.find(m => m.id === 'vidrio-templado')

export default function VidrioTemplado() {
  return <MaterialPage material={material} />
}
