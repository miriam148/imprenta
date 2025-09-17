// src/components/Footer.jsx
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#437057] text-white text-sm mt-8">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* 🏢 Sección empresa */}
        <div>
          <h3 className="font-bold uppercase mb-2">Gluvin Rotulaciones</h3>
          <p>Calle Esteban Salazar Chapela 20 nave 85</p>
          <p>29004 Churriana · Málaga</p>
        </div>

        {/* 🔗 Enlaces */}
        <div>
          <h3 className="font-bold uppercase mb-2">Enlaces</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/servicios" className="hover:underline">
                Servicios
              </Link>
            </li>
            <li>
              <Link to="/empresa" className="hover:underline">
                Empresa
              </Link>
            </li>
            <li>
              <Link to="/proyectos" className="hover:underline">
                Proyectos
              </Link>
            </li>
          </ul>
        </div>

        {/* 📞 Contacto */}
        <div>
          <h3 className="font-bold uppercase mb-2">Contacto</h3>
          <p>
            <a href="mailto:gluvin@gmail.com" className="hover:underline">
              Email
            </a>
          </p>
          <p>
            <a
              href="https://wa.me/34630337444"
              target="_blank"
              className="hover:underline"
            >
              Teléfono
            </a>
          </p>
          <p>
            <a
              href="https://www.instagram.com/gluvin_rotulaciones/"
              target="_blank"
              className="hover:underline"
            >
              Instagram
            </a>
          </p>
        </div>
      </div>

      {/* ⚖️ Footer inferior */}
      <div className="bg-[#2F5249] text-center py-4 text-xs">
        © {new Date().getFullYear()} Gluvin Rotulaciones · Todos los derechos
        reservados.
      </div>
    </footer>
  );
}

export default Footer;
