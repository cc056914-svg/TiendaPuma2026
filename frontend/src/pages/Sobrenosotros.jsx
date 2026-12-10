
export default function SobreNosotros() {
  // Ubicación de Puma en Google Maps
  const ubicacion = "San Felipe del Progreso, Estado de México";

  const mapa =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241024.71436561356!2d-99.80486570546874!3d19.28188080000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cdf50798bb36c5%3A0x3306149457907262!2sPuma!5e0!3m2!1ses-419!2smx!4v1796907856434!5m2!1ses-419!2smx";

  const enlaceMaps =
    "https://www.google.com/maps?q=19.2818808,-99.80486570546874";

  return (
    <main className="bg-white text-gray-900">

      {/* PORTADA */}
      <section
        id="sobre-nosotros"
        className="relative bg-black py-24 px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-red-950 opacity-90"></div>

        <div className="relative max-w-7xl mx-auto text-center">

          <span className="text-red-500 font-bold tracking-[5px]">
            CONÓCENOS
          </span>

          <h1 className="text-5xl md:text-7xl font-black text-white mt-6">
            SOBRE <span className="text-red-600">NOSOTROS</span>
          </h1>

          <p className="text-gray-300 max-w-2xl mx-auto mt-7 text-lg leading-relaxed">
            Somos MiTiendaPumaTito, una tienda enfocada en ofrecer
            productos deportivos que combinan estilo, comodidad
            y calidad para nuestros clientes.
          </p>

          <div className="w-24 h-1 bg-red-600 mx-auto mt-8"></div>

        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-red-600 font-bold tracking-[4px]">
              NUESTRA HISTORIA
            </span>

            <h2 className="text-4xl font-black mt-4">
              ¿QUIÉNES SOMOS?
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed">
              MiTiendaPumaTito es un proyecto de tienda deportiva
              creado para acercar a nuestros clientes diferentes
              opciones de calzado, ropa y accesorios deportivos.
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Nuestro propósito es brindar una experiencia de compra
              sencilla, ofreciendo variedad de productos y una
              atención enfocada en las necesidades de cada persona.
            </p>

          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=900"
              alt="Calzado deportivo"
              className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
            />

            <div className="absolute -bottom-5 -left-5 bg-red-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-black">
                TU ESTILO
              </h3>
              <p className="font-bold">TU ENERGÍA</p>
            </div>
          </div>

        </div>
      </section>

      {/* VALORES */}
      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="text-red-600 font-bold tracking-[4px]">
              LO QUE NOS REPRESENTA
            </span>

            <h2 className="text-4xl font-black mt-3">
              NUESTROS VALORES
            </h2>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {[
              ["🤝", "RESPONSABILIDAD", "Cumplimos con nuestro compromiso hacia los clientes."],
              ["⭐", "CALIDAD", "Buscamos ofrecer productos que cumplan con las expectativas."],
              ["💬", "HONESTIDAD", "Actuamos con transparencia y confianza."],
              ["🔥", "PASIÓN", "Nos motiva el deporte y el estilo de vida activo."]
            ].map((valor, index) => (

              <div
                key={index}
                className="text-center p-8 rounded-2xl border border-gray-200 hover:border-red-600 hover:shadow-xl transition"
              >

                <span className="text-5xl">
                  {valor[0]}
                </span>

                <h3 className="font-black text-lg mt-5">
                  {valor[1]}
                </h3>

                <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                  {valor[2]}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section
        id="ubicacion"
        className="bg-zinc-950 py-20 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="text-red-500 font-bold tracking-[4px]">
              ENCUÉNTRANOS
            </span>

            <h2 className="text-4xl md:text-5xl font-black text-white mt-4">
              NUESTRA <span className="text-red-600">UBICACIÓN</span>
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto mt-5">
              Conoce dónde nos encontramos y visita MiTiendaPumaTito.
              Estamos aquí para ofrecerte estilo, comodidad y calidad.
            </p>

            <div className="w-24 h-1 bg-red-600 mx-auto mt-7"></div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">

            {/* INFORMACIÓN DE UBICACIÓN */}
            <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-8 flex flex-col justify-center">

              <span className="text-5xl mb-5">
                📍
              </span>

              <h3 className="text-2xl font-black text-white mb-4">
                ¿DÓNDE ESTAMOS?
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Visítanos y conoce nuestros productos deportivos.
                Será un gusto atenderte.
              </p>

              <div className="border-t border-zinc-700 mt-6 pt-5">

                <span className="text-red-500 font-bold text-sm">
                  NUESTRA DIRECCIÓN
                </span>

                <p className="text-white mt-2">
                  {ubicacion}
                </p>

              </div>

              <a
                href={enlaceMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-block text-center bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-5 rounded-lg transition duration-300"
              >
                CÓMO LLEGAR →
              </a>

            </div>

            {/* MAPA DE GOOGLE */}
            <div className="md:col-span-2 rounded-2xl overflow-hidden border-2 border-red-600 shadow-2xl min-h-[350px]">

              <iframe
                title="Ubicación de MiTiendaPumaTito"
                src={mapa}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>

            </div>

          </div>
        </div>
      </section>

      {/* BANNER FINAL */}
      <section className="bg-black py-20 px-6 text-center">

        <div className="max-w-4xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-black text-white">
            MÁS QUE UNA TIENDA,
            <span className="text-red-600"> UN ESTILO.</span>
          </h2>

          <p className="text-gray-300 mt-6 text-lg">
            MiTiendaPumaTito, donde encuentras estilo,
            comodidad y energía deportiva.
          </p>

          <div className="w-24 h-1 bg-red-600 mx-auto mt-8"></div>

        </div>
      </section>

    </main>
  );
}
