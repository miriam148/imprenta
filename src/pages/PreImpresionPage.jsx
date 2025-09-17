
import BotonPresupuesto from "../components/BotonPresupuesto";

function PreimpresionPage() {
  return (
    <section className="min-h-screen bg-white px-6 py-12 text-black">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-lime-700">
          Servicio de Preimpresión
        </h1>

        <p className="mb-4 text-lg">
          La preimpresión es el proceso que asegura que tus archivos estén
          perfectamente preparados antes de enviarlos a imprenta.
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Revisión de márgenes, sangrados y resolución.</li>
          <li>Corrección de color y ajustes para impresión profesional.</li>
          <li>Adaptación de archivos a formatos óptimos.</li>
          <li>Asesoramiento para que tu diseño se vea impecable al imprimir.</li>
        </ul>

        <p className="text-lg mb-6">
          Nuestro equipo se asegura de que tu diseño se imprima con la mayor
          calidad posible, evitando errores y garantizando resultados
          profesionales.
        </p>

      <BotonPresupuesto/>
      </div>
    </section>
  );
}

export default PreimpresionPage;
