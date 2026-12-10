
const redes = [
  {
    nombre: "Instagram",
    descripcion: "Conoce nuestras novedades y productos.",
    usuario: "@MiTiendaPumaTito",
    enlace: "https://www.instagram.com/internacionalv2?lqvp=MXkya3l1ZDZmaDZpNA==",
    icono: "📸",
  },
  {
    nombre: "Facebook",
    descripcion: "Síguenos para conocer nuestras promociones.",
    usuario: "MiTiendaPumaTito",
    enlace: "https://www.facebook.com/share/1CQkCSiV5B/",
    icono: "📘",
  },
  {
    nombre: "TikTok",
    descripcion: "Descubre nuestros productos en videos.",
    usuario: "@MiTiendaPumaTito",
    enlace: "https://www.tiktok.com/@puma?_r=1&_t=ZS-9BlIzPvOMzc",
    icono: "🎵",
  },
];

export default function Redessociales() {
  return (
    <section
      id="redes-sociales"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto text-center">

        <span className="text-red-600 font-bold tracking-widest">
          SÍGUENOS
        </span>

        <h2 className="text-4xl font-bold mt-3 mb-4">
          Nuestras <span className="text-red-600">Redes Sociales</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          Mantente al día con MiTiendaPumaTito. Síguenos en nuestras
          redes sociales y conoce nuestros productos, novedades y promociones.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {redes.map((red) => (
            <div
              key={red.nombre}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 hover:border-red-600 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl mb-5">
                {red.icono}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {red.nombre}
              </h3>

              <p className="text-gray-400 text-sm mb-4">
                {red.descripcion}
              </p>

              <p className="text-red-500 font-semibold mb-6">
                {red.usuario}
              </p>

              <a
                href={red.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg transition"
              >
                Visitar
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
