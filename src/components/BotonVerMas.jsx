import { Link } from "react-router-dom";

function BotonVerMas({ to, texto = "Ver más" }) {
  return (
    <Link
      to={to}
      className="px-4 py-2 bg-lime-700 text-white rounded-lg font-semibold hover:bg-lime-600 transition-colors"
    >
      {texto}
    </Link>
  );
}

export default BotonVerMas;
