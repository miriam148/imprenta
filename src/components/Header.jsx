import whatsappW from "../assets/whatsappW.png";
import instagram from "../assets/iconins.png";
import localizacionW from "../assets/localizacionW.png";
import correoW from "../assets/correoW.png";
import logoR from "../assets/logoR.png"
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      {/* 🟩 Fila superior: fondo negro, móvil en columna y desktop en fila */}
      <div className="bg-zinc-800 text-white text-lg px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-3">
          {/* 🔗 Contactos (dirección, whatsapp, correo, insta) */}
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-2">
            {/* Dirección */}
            <a
              href="https://www.google.com/maps?q=Gluvin,+C.+Esteban+Salazar+Chapela,+20,+Churriana,+Málaga"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-lime-500 transition"
            >
              <img
                src={localizacionW}
                alt="Dirección"
                className="h-6 w-6 invert"
              />
              <span className="whitespace-nowrap">
                CALLE ESTEBAN SALAZAR CHAPELA 20 · MÁLAGA
              </span>
            </a>

            {/* Teléfono */}
            <a
              href="https://wa.me/34655181239"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-lime-500 transition"
            >
              <img src={whatsappW} alt="WhatsApp" className="h-6 w-6 invert" />
              <span>630 33 74 44</span>
            </a>

            {/* Correo */}
            <a
              href="mailto:miriamibanez@gmail.com"
              className="flex items-center gap-1 hover:text-lime-500 transition"
            >
              <img src={correoW} alt="Correo" className="h-6 w-6 invert" />
              <span>gluvininfo@gmail.com</span>
            </a>

            {/* Instagram 
            <a
              href="https://www.instagram.com/gluvin_rotulaciones/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-lime-500 transition"
            >
              <img src={instagram} alt="Instagram" className="h-6 w-6 invert" />
            </a>*/}
          </div>

          {/* 🟢 Botón Presupuesto */}
          <div className="mt-2 md:mt-0">
            <Link
              to="/contacto"
              className="bg-[#c3d200] text-white px-4 py-1 font-bold uppercase text-sm hover:bg-zinc-800 transition rounded hover:text-[#c3d200] transition"
            >
              ¿Tienes algún proyecto en mente?
            </Link>
          </div>
        </div>
      </div>

      {/* ⚪ Fila inferior: logo + menú */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-3 gap-2">
          {/* Logo */}
          <Link to="/">
          <img src={logoR} alt="Logo Gluvin" className="h-12 object-contain" /></Link>

          {/* Menú solo visible en escritorio */}
          <nav className="hidden md:flex space-x-6 font-bold uppercase text-sm text-black">
            <Link to="/empresa" className="hover:text-lime-500 transition">
              Empresa
            </Link>
            <Link to="/proyectos" className="hover:text-lime-500 transition">
              Proyectos
            </Link>
            <Link to="/contacto" className="hover:text-lime-500 transition">
              Contacto
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
