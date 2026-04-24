import { materials } from '../../data/materials'
import MaterialPage from '../../components/MaterialPage'

const material = materials.find(m => m.id === 'alucobond-3d')

export default function Alucobond3D() {
  return <MaterialPage material={material} />
}
