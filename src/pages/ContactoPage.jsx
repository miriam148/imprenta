// src/pages/ContactoPage.jsx
import logoV from "../assets/logoV.png";
import whatsappW from "../assets/whatsappW.png";
import instagramW from "../assets/instagramW.png";
import correoW from "../assets/correoW.png";
function ContactoPage() {
  return (
    <section className="min-h-screen bg-white px-4 pt-20 pb-10 text-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-24 items-start">
        {/* 📝 Formulario */}
        <form className="space-y-6">
          <h2 className="text-2xl font-bold mb-2">
            ¿Tienes algún proyecto en mente?
          </h2>
          <p className="mb-4">
            Rellena el siguiente formulario y nos pondremos en contacto contigo.
          </p>
          <input
            type="text"
            placeholder="Nombre"
            className="w-full border border-gray-300 p-3 rounded"
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full border border-gray-300 p-3 rounded"
          />
          <textarea
            placeholder="Cuéntanos tu proyecto..."
            rows="5"
            className="w-full border border-gray-300 p-3 rounded"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-lime-600 text-white py-3 rounded hover:bg-lime-500 transition"
          >
            Enviar
          </button>
        </form>

        {/* 📞 Contacto directo y logo */}
        <div className="text-center md:text-left md:ml-8">
          <img src={logoV} alt="Logo" className="mx-auto md:mx-0 mb-6 w-28" />
          <h3 className="text-xl font-semibold mb-2">
            También puedes escribirnos directamente:
          </h3>
          <div className="flex flex-col gap-4 items-center md:items-start">
            <div className="flex items-center gap-2 ">
              <img src={whatsappW} alt="Logo de whatsapp" className="w-6 h-6" />
              <a
                href="https://wa.me/34630337444"
                className="text-lime-600 hover:underline"
              >
                630337444
              </a>
            </div>

            <div className="flex items-center gap-2 ">
              <img
                src={instagramW}
                alt="Logo de Instagram"
                className="w-6 h-6"
              />
              <a
                href="https://www.instagram.com/gluvin_rotulaciones/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lime-600 hover:underline"
              >
                @gluvin_rotulaciones
              </a>
            </div>
            <div className="flex items-center gap-2">
              <img
                src={correoW}
                alt="Icono de correo electrónico"
                className="w-6 h-6"
              />
              <a
                href="mailto:gluvininfo@gmail.com"
                className="text-lime-600 hover:underline"
              >
                gluvin@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactoPage;
