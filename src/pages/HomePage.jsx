// src/pages/HomePage.jsx
import impresora from '../assets/impresora.png'
import TarjetaServicio from '../components/TarjetaServicio';

const servicios = [
  {
    titulo: "Preimpresión",
    descripcion: "Preparamos tus diseños para que salgan perfectos en impresión.",
    ruta: "/servicios/preimpresion",
    logo: impresora,
  },
  {
    titulo: "Imprenta",
    descripcion: "Tarjetas, flyers, catálogos... todo lo que puedas imaginar.",
    ruta: "/servicios/imprenta",
    logo: impresora,
  },
  {
    titulo: "Impresión en gran Formato",
    descripcion: "Vinilos, lonas y soportes para grandes dimensiones.",
    ruta: "/servicios/granformato",
    logo: impresora,
  },
  {
    titulo: "Rotulación",
    descripcion: "Diseño e instalación de rótulos luminosos y corpóreos.",
    ruta: "/servicios/rotulacion",
    logo: impresora,
  },
  {
    titulo: "Corte y Fresado",
    descripcion: "Corte láser y fresado para soportes rígidos como PVC o metacrilato.",
    ruta: "/servicios/corte",
    logo: impresora,
  },
  {
    titulo: "Instalación",
    descripcion: "Nos encargamos del montaje de todos tus materiales.",
    ruta: "/servicios/instalacion",
    logo: impresora,
  },
];

function HomePage() {
  return (
    <section className="min-h-screen bg-white px-4 py-10 text-black">
      <h2 className="text-3xl font-bold text-center mb-10"></h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {servicios.map((servicio, index) => (
          <TarjetaServicio
            key={index}
            milogo={servicio.logo}
            titulo={servicio.titulo}
            descripcion={servicio.descripcion}
            ruta={servicio.ruta}
          />
        ))}
      </div>
    </section>
  );
}

export default HomePage;

