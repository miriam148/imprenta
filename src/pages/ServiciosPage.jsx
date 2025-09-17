// src/pages/ServiciosPage.jsx

function ServiciosPage() {
  return (
    <main className="p-4 flex">
      <aside className="w-1/4">
        {/* Aquí irá el sidebar con los enlaces a servicios */}
        <p>Sidebar de servicios</p>
      </aside>

      <section className="w-3/4">
        {/* Aquí irán las tarjetas */}
        <h2>Servicios disponibles</h2>
        <p>Aquí aparecerán las tarjetas de cada servicio.</p>
      </section>
    </main>
  );
}

export default ServiciosPage;
