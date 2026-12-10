
export default function Serviciosproductos() {
  const servicios = [
    {
      icono: "🛒",
      titulo: "Compra fácil",
      descripcion:
        "Encuentra productos deportivos de manera sencilla y rápida."
    },
    {
      icono: "👟",
      titulo: "Variedad de productos",
      descripcion:
        "Contamos con diferentes opciones de calzado, ropa y accesorios deportivos."
    },
    {
      icono: "💬",
      titulo: "Atención al cliente",
      descripcion:
        "Te ayudamos a encontrar los productos que necesitas."
    }
  ];

  const productos = [
    {
      nombre: "Puma RS-X",
      categoria: "Calzado deportivo",
      precio: "$1,499",
      imagen:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
      nombre: "Sudadera deportiva",
      categoria: "Ropa deportiva",
      precio: "$899",
      imagen:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
      nombre: "Mochila deportiva",
      categoria: "Accesorios",
      precio: "$699",
      imagen:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
    }
  ];

  return (
    <section
      id="servicios-productos"
      className="bg-zinc-950 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* TÍTULO */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold uppercase">
            Servicios y <span className="text-red-600">Productos</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Todo lo que necesitas para complementar tu estilo deportivo.
          </p>
        </div>

        {/* SERVICIOS */}
        <h3 className="text-3xl font-bold mb-8">
          Nuestros servicios
        </h3>

        <div className="grid md:grid-cols-3 gap-7 mb-20">
          {servicios.map((servicio, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center hover:border-red-600 transition"
            >
              <div className="text-5xl mb-5">
                {servicio.icono}
              </div>

              <h4 className="text-xl font-bold text-red-500 mb-3">
                {servicio.titulo}
              </h4>

              <p className="text-gray-400 leading-7">
                {servicio.descripcion}
              </p>
            </div>
          ))}
        </div>

        {/* PRODUCTOS */}
        <h3 className="text-3xl font-bold mb-8">
          Nuestros productos
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {productos.map((producto, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-red-600 transition"
            >
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <p className="text-red-500 text-sm mb-2">
                  {producto.categoria}
                </p>

                <h4 className="text-2xl font-bold mb-3">
                  {producto.nombre}
                </h4>

                <p className="text-xl font-bold text-white">
                  {producto.precio}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
