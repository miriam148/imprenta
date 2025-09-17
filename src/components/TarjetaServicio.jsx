// TarjetaServicio.jsx

import BotonVerMas from "./BotonVerMas";

function TarjetaServicio({ milogo, titulo, descripcion, ruta }) {
  return (
    <div className="group relative h-96 w-72 [perspective:1000px]">
      <div className="absolute duration-700 w-full h-full [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]">

        {/* 🟢 Cara frontal */}
        <div className="absolute w-full h-full rounded-2xl bg-gradient-to-br from-[#c3d200] to-[#c3d200] p-6 text-white [backface-visibility:hidden] shadow-xl">
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold tracking-wide">{titulo}</h3>
              <img src={milogo} alt={`Logo de ${titulo}`} className="w-10 h-10 object-contain" />
            </div>
            <div className="mt-6 text-sm leading-relaxed opacity-90">
              <p>{descripcion}</p>
            </div>
            <div className="mt-auto">
              <p className="text-xs text-gray-300 italic">Pasa el cursor para más info</p>
            </div>
          </div>
        </div>

        {/* ⚪ Cara trasera */}
        <div className="absolute w-full h-full rounded-2xl bg-white p-6 text-gray-800 [transform:rotateX(180deg)] [backface-visibility:hidden] shadow-2xl">
          <div className="flex flex-col h-full">
            <h4 className="text-lg font-semibold mb-4">¿Quieres saber más?</h4>
            <p className="flex-grow text-sm leading-relaxed">
              Accede a la página de detalle donde explicamos todo sobre nuestro servicio de <strong>{titulo}</strong>.
            </p>
            <div className="flex justify-end mt-auto">
              <BotonVerMas to={ruta} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default TarjetaServicio;
