import { materials } from '../../data/materials'
import MaterialPage from '../../components/MaterialPage'

const material = materials.find(m => m.id === 'cubiertas-termoacusticas')

export default function CubiertasTermoacusticas() {
  return <MaterialPage material={material} />
}
