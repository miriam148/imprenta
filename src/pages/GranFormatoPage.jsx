import BotonPresupuesto from "../components/BotonPresupuesto";

function GranFormatoPage() {
  return (
    <section className="min-h-screen bg-white px-6 py-12 text-black">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold text-lime-700">
          Impresión en Gran Formato
        </h1>

        <p className="text-lg">
          ¿Necesitas dar visibilidad a tu negocio o evento? La impresión en gran formato es perfecta para destacar tu imagen de marca en cualquier espacio. Nos especializamos en la producción de materiales a gran escala con calidad profesional y resistencia garantizada.
        </p>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            ¿Qué incluye nuestro servicio?
          </h2>
          <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
            <li>Impresión de vinilos adhesivos para escaparates y cristaleras.</li>
            <li>Lonas publicitarias para interior o exterior.</li>
            <li>Posters y cartelería en distintos tamaños y acabados.</li>
            <li>Materiales resistentes a la intemperie y exposición solar.</li>
            <li>Montaje e instalación opcional por nuestro equipo técnico.</li>
          </ul>
        </div>

        <p className="text-lg text-gray-800">
          Ya sea para promocionar tu negocio, decorar un local o preparar una feria, te ayudamos a impactar con gran calidad y máxima visibilidad.
        </p>

        <div className="pt-4">
         <BotonPresupuesto/>
        </div>
       
      </div>
    </section>
  );
}

export default GranFormatoPage;
