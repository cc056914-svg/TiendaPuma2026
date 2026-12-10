
export default function Testimonios() {
  const opiniones = [
    {
      nombre: "Carlos Martínez",
      inicial: "C",
      producto: "Calzado deportivo",
      comentario:
        "Me gustaron mucho los tenis. Tienen un estilo moderno y son cómodos para mis actividades diarias.",
      estrellas: 5
    },
    {
      nombre: "Andrea López",
      inicial: "A",
      producto: "Ropa deportiva",
      comentario:
        "Encontré ropa deportiva con diseños muy buenos. La variedad de productos me pareció excelente.",
      estrellas: 5
    },
    {
      nombre: "Daniel Hernández",
      inicial: "D",
      producto: "Accesorios deportivos",
      comentario:
        "Me gustó la variedad de accesorios y la atención recibida. Es una buena opción para buscar productos deportivos.",
      estrellas: 5
    }
  ];

  return (
    <section
      id="testimonios"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* ENCABEZADO */}
        <div className="text-center mb-14">
          <p className="text-red-500 font-bold tracking-widest uppercase mb-3">
            Opiniones
          </p>

          <h2 className="text-4xl md:text-5xl font-bold uppercase">
            Nuestros <span className="text-red-600">Testimonios</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Conoce las opiniones sobre nuestros productos y servicios.
          </p>
        </div>

        {/* TARJETAS DE OPINIONES */}
        <div className="grid md:grid-cols-3 gap-8">

          {opiniones.map((opinion, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-red-600 transition duration-300"
            >

              {/* ESTRELLAS */}
              <div className="text-yellow-400 text-2xl mb-5">
                {"★".repeat(opinion.estrellas)}
              </div>

              {/* COMENTARIO */}
              <p className="text-gray-300 leading-8 mb-7">
                "{opinion.comentario}"
              </p>

              {/* CLIENTE */}
              <div className="flex items-center gap-4 border-t border-zinc-700 pt-5">

                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-xl font-bold">
                  {opinion.inicial}
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    {opinion.nombre}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {opinion.producto}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* MENSAJE FINAL */}
        <div className="text-center mt-14">
          <p className="text-gray-400">
            En MiTienda<span className="text-red-600 font-bold">PumaTito</span>,
            nos interesa ofrecerte una buena experiencia de compra.
          </p>
        </div>

      </div>
    </section>
  );
}
