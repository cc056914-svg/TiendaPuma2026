
import { useState } from "react";

export default function Contacto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    asunto: "",
    mensaje: "",
  });

  const [enviando, setEnviando] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState("");

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setMensajeEstado("");

   
    try {
      const respuesta = await fetch(
        "https://formspree.io/f/xqpqokoz",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Nombre: formulario.nombre,
            "Correo electrónico": formulario.correo,
            Asunto: formulario.asunto,
            Comentarios: formulario.mensaje,
          }),
        }
      );

      if (respuesta.ok) {
        setFormulario({
          nombre: "",
          correo: "",
          asunto: "",
          mensaje: "",
        });

        setMensajeEstado("¡Tu mensaje se envió correctamente!");
      } else {
        setMensajeEstado(
          "No se pudo enviar el mensaje. Inténtalo nuevamente."
        );
      }

    } catch {
      setMensajeEstado(
        "Ocurrió un error de conexión. Inténtalo nuevamente."
      );

    } finally {
      setEnviando(false);
    }

  };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-black text-white py-20 px-6"
    >
      {/* DECORACIÓN */}
      <div className="absolute top-10 right-10 text-8xl text-red-600/10 font-bold">
        P
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ENCABEZADO */}
        <div className="text-center mb-12">

          <p className="text-red-500 font-bold tracking-[.3em] uppercase mb-3">
            Estamos para ayudarte
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold uppercase">
            Contácta<span className="text-red-600">nos</span>
          </h2>

          <div className="w-32 h-1 bg-red-600 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            ¿Tienes alguna duda sobre nuestros productos o servicios?
            Envíanos un mensaje y con gusto atenderemos tu consulta.
          </p>

        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={manejarEnvio}
          className="space-y-6 max-w-3xl mx-auto p-6 md:p-10 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl"
        >

          {/* NOMBRE */}
          <div>
            <label
              htmlFor="nombre"
              className="block text-sm font-semibold text-white mb-2"
            >
              Nombre completo
            </label>

            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formulario.nombre}
              onChange={manejarCambio}
              placeholder="Escribe tu nombre completo..."
              required
              className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 bg-black border border-zinc-700 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none transition"
            />
          </div>

          {/* CORREO */}
          <div>
            <label
              htmlFor="correo"
              className="block text-sm font-semibold text-white mb-2"
            >
              Correo electrónico
            </label>

            <input
              type="email"
              id="correo"
              name="correo"
              value={formulario.correo}
              onChange={manejarCambio}
              placeholder="ejemplo@correo.com"
              required
              className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 bg-black border border-zinc-700 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none transition"
            />
          </div>

          {/* ASUNTO */}
          <div>
            <label
              htmlFor="asunto"
              className="block text-sm font-semibold text-white mb-2"
            >
              Asunto
            </label>

            <input
              type="text"
              id="asunto"
              name="asunto"
              value={formulario.asunto}
              onChange={manejarCambio}
              placeholder="Motivo de tu consulta..."
              required
              className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 bg-black border border-zinc-700 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none transition"
            />
          </div>

          {/* MENSAJE */}
          <div>
            <label
              htmlFor="mensaje"
              className="block text-sm font-semibold text-white mb-2"
            >
              Mensaje
            </label>

            <textarea
              id="mensaje"
              name="mensaje"
              value={formulario.mensaje}
              onChange={manejarCambio}
              rows="5"
              placeholder="Escribe tu mensaje aquí..."
              required
              className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 bg-black border border-zinc-700 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none transition resize-none"
            />
          </div>

          {/* BOTÓN */}
          <button
            type="submit"
            disabled={enviando}
            className="w-full py-4 px-6 rounded-lg font-bold tracking-widest text-white bg-red-600 hover:bg-red-700 shadow-lg hover:shadow-red-600/20 transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {enviando ? "ENVIANDO..." : "ENVIAR MENSAJE"}
          </button>

          {/* ESTADO DEL ENVÍO */}
          {mensajeEstado && (
            <p
              role="status"
              aria-live="polite"
              className={
                mensajeEstado.startsWith("¡")
                  ? "text-green-400 font-semibold text-center"
                  : "text-red-400 font-semibold text-center"
              }
            >
              {mensajeEstado}
            </p>
          )}

        </form>

        {/* PIE DE SECCIÓN */}
        <div className="text-center mt-10">
          <h3 className="text-2xl font-bold">
            MiTienda<span className="text-red-600">PumaTito</span>
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Gracias por comunicarte con nosotros.
          </p>
        </div>

      </div>
    </section>
  );
}
