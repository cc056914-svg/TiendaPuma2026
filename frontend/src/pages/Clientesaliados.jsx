
export default function Clientesaliados() {
  const clientes = [
    {
      icono: "🏃",
      titulo: "Deportistas",
      descripcion:
        "Personas que practican actividades deportivas y buscan productos cómodos y funcionales."
    },
    {
      icono: "🎒",
      titulo: "Estudiantes",
      descripcion:
        "Jóvenes que buscan ropa, calzado y accesorios deportivos para sus actividades diarias."
    },
    {
      icono: "👨‍👩‍👧‍👦",
      titulo: "Público en general",
      descripcion:
        "Personas interesadas en la moda deportiva, comodidad y estilo."
    }
  ];

  const aliados = [
  {
  nombre: "PUMA",
  descripcion: "Marca deportiva de calzado, ropa y accesorios.",
  imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Puma-logo-%28text%29.svg"
},
    {
      nombre: "ADIDAS",
      descripcion: "Marca reconocida por sus productos deportivos.",
      imagen: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg"
    },
    {
      nombre: "NIKE",
      descripcion: "Marca de artículos deportivos y ropa.",
      imagen: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
    }
  ];

  return (
    <section
      id="clientes-aliados"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* TÍTULO */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold uppercase">
            Clientes y <span className="text-red-600">Aliados</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Conoce a las personas a quienes dirigimos nuestros productos.
          </p>
        </div>

        {/* CLIENTES */}
        <h3 className="text-3xl font-bold mb-8">
          Nuestros clientes
        </h3>

        <div className="grid md:grid-cols-3 gap-7 mb-20">
          {clientes.map((cliente, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center hover:border-red-600 transition"
            >
              <div className="text-5xl mb-5">
                {cliente.icono}
              </div>

              <h4 className="text-xl font-bold text-red-500 mb-3">
                {cliente.titulo}
              </h4>

              <p className="text-gray-400 leading-7">
                {cliente.descripcion}
              </p>
            </div>
          ))}
        </div>

        {/* ALIADOS */}
        <h3 className="text-3xl font-bold mb-8">
          Nuestros aliados
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {aliados.map((aliado, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 text-center hover:scale-105 transition duration-300"
            >
              <div className="h-28 flex items-center justify-center mb-5">
                <img
                  src={aliado.imagen}
                  alt={`Logo de ${aliado.nombre}`}
                  className="max-h-24 max-w-full object-contain"
                />
              </div>

              <h4 className="text-2xl font-bold text-black mb-3">
                {aliado.nombre}
              </h4>

              <p className="text-gray-600">
                {aliado.descripcion}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
