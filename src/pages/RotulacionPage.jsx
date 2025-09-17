import BotonPresupuesto from "../components/BotonPresupuesto";

function RotulacionPage() {
  return (
    <section className="min-h-screen bg-white px-4 py-10 text-black">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-lime-700">Servicio de Rotulación</h1>

        <p className="text-lg text-gray-800">
          Damos vida a tus ideas a través de rotulaciones creativas, profesionales y resistentes. Adaptamos cada diseño a tu espacio, superficie y estilo.
        </p>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            ¿Qué tipo de rotulaciones ofrecemos?
          </h2>
          <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
            <li>Rotulación de escaparates y cristaleras.</li>
            <li>Rótulos luminosos, corpóreos y vinilos de corte.</li>
            <li>Decoración de interiores con vinilos personalizados.</li>
            <li>Rotulación de vehículos comerciales y flotas.</li>
            <li>Materiales resistentes para interior y exterior.</li>
          </ul>
        </div>

        <div className="pt-6">
          <BotonPresupuesto />
        </div>
      </div>
    </section>
  );
}

export default RotulacionPage;
