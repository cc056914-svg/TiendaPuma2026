
import { useState } from "react";

export default function Galeria() {
  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

  const imagenes = [
    { nombre: "Tenis deportivos", imagen: "/imagenes/imagen1.jpg" },
    { nombre: "Ropa deportiva", imagen: "/imagenes/imagen2.jpg" },
    { nombre: "Mochilas deportivas", imagen: "/imagenes/imagen3.jpg" },
    { nombre: "Calzado Puma", imagen: "/imagenes/imagen4.jpg" },
    { nombre: "Sudaderas", imagen: "/imagenes/imagen5.jpg" },
    { nombre: "Accesorios deportivos", imagen: "/imagenes/imagen6.jpg" },
    { nombre: "Tenis casuales", imagen: "/imagenes/imagen7.jpg" },
    { nombre: "Moda deportiva", imagen: "/imagenes/imagen8.jpg" },
    { nombre: "Colección deportiva", imagen: "/imagenes/imagen9.jpg" },
    { nombre: "Estilo deportivo", imagen: "/imagenes/imagen10.jpg" }
  ];

  const filas = [];

  for (let i = 0; i < imagenes.length; i += 2) {
    filas.push(imagenes.slice(i, i + 2));
  }

  return (
    <section
      id="galeria"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* ENCABEZADO */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold uppercase">
            Nuestra <span className="text-red-600">Galería</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Conoce nuestros productos y colecciones deportivas.
          </p>
        </div>

        {/* TABLA DE IMÁGENES */}
        <div className="overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full table-fixed border-collapse">
            <tbody>
              {filas.map((fila, index) => (
                <tr key={index}>
                  {fila.map((item, posicion) => (
                    <td
                      key={posicion}
                      className="w-1/2 p-3 md:p-5 border border-zinc-800"
                    >
                      <div className="bg-zinc-900 rounded-xl overflow-hidden group">

                        <div className="overflow-hidden">
                          <img
                            src={item.imagen}
                            alt={item.nombre}
                            onClick={() => setImagenSeleccionada(item)}
                            className="w-full h-48 sm:h-64 md:h-80 object-cover cursor-pointer group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        <div className="p-4 text-center">
                          <h3 className="text-lg md:text-xl font-bold text-white">
                            {item.nombre}
                          </h3>

                          <div className="w-16 h-1 bg-red-600 mx-auto mt-3 rounded-full"></div>
                        </div>

                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SECCIÓN DE VIDEOS */}
        <div className="mt-20">

          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-bold uppercase">
              Nuestros <span className="text-red-600">Videos</span>
            </h3>

            <p className="text-gray-400 mt-4">
              Descubre nuestros productos y colecciones deportivas.
            </p>
          </div>

          {/* TRES IFRAMES PARA VIDEOS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* VIDEO 1 */}
            <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-red-600 transition-all duration-300">

              <iframe
                width="100%"
                height="250"
                src="https://www.youtube.com/embed/LPYJLJPauOQ"
                title="Colección Puma"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full aspect-video"
              ></iframe>

              <div className="p-4 text-center">
                <h4 className="text-lg font-bold">Colección Puma</h4>
                <div className="w-16 h-1 bg-red-600 mx-auto mt-3 rounded-full"></div>
              </div>
            </div>

            {/* VIDEO 2 */}
            <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-red-600 transition-all duration-300">

              <iframe
                width="100%"
                height="250"
                src="https://www.youtube.com/embed/gSy_p_lX4JQ"
                title="Productos deportivos"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full aspect-video"
              ></iframe>

              <div className="p-4 text-center">
                <h4 className="text-lg font-bold">Productos deportivos</h4>
                <div className="w-16 h-1 bg-red-600 mx-auto mt-3 rounded-full"></div>
              </div>
            </div>

            {/* VIDEO 3 */}
            <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-red-600 transition-all duration-300">

              <iframe
                width="100%"
                height="250"
                src="https://www.youtube.com/embed/llRRqGucAiM"
                title="Estilo deportivo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full aspect-video"
              ></iframe>

              <div className="p-4 text-center">
                <h4 className="text-lg font-bold">Estilo deportivo</h4>
                <div className="w-16 h-1 bg-red-600 mx-auto mt-3 rounded-full"></div>
              </div>
            </div>

          </div>
        </div>

        {/* MENSAJE FINAL */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold">
            MiTienda<span className="text-red-600">PumaTito</span>
          </h3>

          <p className="text-gray-400 mt-3">
            Calidad, comodidad y estilo deportivo.
          </p>
        </div>

      </div>

      {/* VISOR DE IMAGEN GRANDE */}
      {imagenSeleccionada && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setImagenSeleccionada(null)}
        >

          {/* BOTÓN CERRAR */}
          <button
            onClick={() => setImagenSeleccionada(null)}
            className="absolute top-5 right-6 text-white text-4xl hover:text-red-600 transition-colors"
            aria-label="Cerrar imagen"
          >
            &times;
          </button>

          {/* IMAGEN AMPLIADA */}
          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={imagenSeleccionada.imagen}
              alt={imagenSeleccionada.nombre}
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />

            <h3 className="text-white text-xl md:text-2xl font-bold mt-5">
              {imagenSeleccionada.nombre}
            </h3>

            <div className="w-20 h-1 bg-red-600 mt-3 rounded-full"></div>
          </div>

        </div>
      )}

    </section>
  );
}
