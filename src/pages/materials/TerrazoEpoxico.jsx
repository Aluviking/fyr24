import { materials } from '../../data/materials'
import MaterialPage from '../../components/MaterialPage'

const material = materials.find(m => m.id === 'terrazo-epoxico')

export default function TerrazoEpoxico() {
  return <MaterialPage material={material} />
}
