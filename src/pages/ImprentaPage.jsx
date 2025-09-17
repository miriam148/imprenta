import BotonPresupuesto from "../components/BotonPresupuesto";


function ImprentaPage() {
  return (
    <section className="min-h-screen bg-green px-4 py-10 text-black">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-lime-700">Servicio de Imprenta</h1>

        <p className="text-lg text-gray-800">
          Nuestro servicio de imprenta cubre desde pequeñas tiradas rápidas hasta producciones en gran volumen,
          siempre con acabados profesionales y una atención especial al detalle.
          Nos adaptamos a cada necesidad para que tu material impreso represente fielmente la identidad de tu marca.
        </p>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            ¿Qué puedes imprimir con nosotros?
          </h2>
          <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
            <li>Tarjetas de visita, flyers, dípticos y trípticos.</li>
            <li>Revistas, catálogos, manuales y libros.</li>
            <li>Etiquetas adhesivas, packaging personalizado.</li>
            <li>Gran variedad de tipos de papel y acabados: brillo, mate, plastificados, etc.</li>
            <li>Impresión digital para urgencias o tiradas cortas, y offset para grandes cantidades.</li>
          </ul>
        </div>

        <div className="pt-6">
          <BotonPresupuesto />
        </div>
      </div>
    </section>
  );
}

export default ImprentaPage;
