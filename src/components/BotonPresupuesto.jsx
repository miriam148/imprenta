
import { Link } from 'react-router-dom'

const BotonPresupuesto = () => {
  return (
    <Link
      to="/contacto"
      className="bg-lime-600 text-white px-4 py-2 rounded font-semibold hover:bg-lime-500 transition"
    >
      Pedir presupuesto
    </Link>
  )
}

export default BotonPresupuesto
