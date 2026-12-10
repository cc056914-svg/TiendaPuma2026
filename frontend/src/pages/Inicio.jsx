
import hero from "../assets/hero.png";

export default function Inicio() {

  const productos = [
    {
      nombre: "Puma RS-X",
      categoria: "Calzado deportivo",
      precio: "$1,499",
      imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
      nombre: "Sudadera deportiva",
      categoria: "Ropa deportiva",
      precio: "$899",
      imagen: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
      nombre: "Mochila deportiva",
      categoria: "Accesorios",
      precio: "$699",
      imagen: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
    }
  ];

  return (
    <main className="w-full bg-white text-gray-900">

      {/* PORTADA PRINCIPAL */}
      <section 
      id="inicio" 
      className="relative min-h-[650px] flex items-center overflow-hidden bg-black">

        <img
          src={hero}
          alt="Colección deportiva"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 py-24 w-full">

          <span className="text-red-500 font-bold tracking-[5px] text-sm">
            BIENVENIDO A MITIENDAPUMATITO
          </span>

          <h1 className="text-5xl md:text-8xl font-black text-white mt-7 leading-tight">
            DEFINE
            <br />
            <span className="text-red-600">TU ESTILO.</span>
            <br />
            SUPERA TUS LÍMITES.
          </h1>

          <p className="text-gray-300 max-w-xl mt-7 text-lg leading-relaxed">
            Descubre nuestra colección de productos deportivos.
            Encuentra calidad, comodidad y estilo para acompañarte
            en cada momento.
          </p>

          <button
            onClick={() =>
              document.getElementById("productos")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-9 px-10 py-4 bg-red-600 text-white font-black rounded-md hover:bg-white hover:text-red-600 transition duration-300"
          >
            DESCUBRIR PRODUCTOS →
          </button>

        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[
            ["🚚", "ENVÍOS", "Consulta nuestras opciones de entrega."],
            ["⭐", "CALIDAD", "Productos para complementar tu estilo."],
            ["🛍️", "VARIEDAD", "Encuentra diferentes opciones deportivas."]
          ].map((item, index) => (

            <div
              key={index}
              className="flex items-center gap-5 p-6 border border-gray-200 rounded-xl hover:shadow-xl transition duration-300"
            >
              <span className="text-4xl">{item[0]}</span>

              <div>
                <h3 className="font-black text-lg">{item[1]}</h3>
                <p className="text-gray-500 text-sm mt-1">{item[2]}</p>
              </div>

            </div>

          ))}

        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="bg-gray-100 py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="text-red-600 font-bold tracking-[4px]">
              EXPLORA
            </span>

            <h2 className="text-4xl font-black mt-3">
              NUESTRAS CATEGORÍAS
            </h2>

            <p className="text-gray-500 mt-4">
              Encuentra lo que necesitas para tu estilo deportivo.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

            {[
              ["👟", "CALZADO", "Calzado deportivo para cada ocasión."],
              ["👕", "ROPA DEPORTIVA", "Comodidad para tus actividades."],
              ["🎒", "ACCESORIOS", "Complementa tu estilo."]
            ].map((item, index) => (

              <div
                key={index}
                className="bg-white p-12 text-center rounded-2xl shadow-sm hover:bg-red-600 hover:text-white transition duration-300 group"
              >

                <span className="text-6xl">{item[0]}</span>

                <h3 className="font-black text-xl mt-5">
                  {item[1]}
                </h3>

                <p className="text-gray-500 group-hover:text-white mt-3">
                  {item[2]}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section id="productos" className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="text-red-600 font-bold tracking-[4px]">
              NUESTRA COLECCIÓN
            </span>

            <h2 className="text-4xl md:text-5xl font-black mt-4">
              PRODUCTOS DESTACADOS
            </h2>

            <p className="text-gray-500 mt-4">
              Descubre algunos de nuestros productos.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9">

            {productos.map((producto, index) => (

              <article
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 group"
              >

                <div className="overflow-hidden bg-gray-100">

                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                  />

                </div>

                <div className="p-6">

                  <p className="text-red-600 text-sm font-bold">
                    {producto.categoria}
                  </p>

                  <h3 className="text-xl font-black mt-2">
                    {producto.nombre}
                  </h3>

                  <p className="text-2xl font-black mt-4">
                    {producto.precio}
                  </p>

                  <button className="w-full mt-6 bg-black text-white py-3 font-bold rounded-md hover:bg-red-600 transition duration-300">
                    VER PRODUCTO
                  </button>

                </div>

              </article>

            ))}

          </div>
        </div>
      </section>

      {/* BANNER PROMOCIONAL */}
      <section className="relative bg-black py-24 px-6 overflow-hidden">

        <div className="absolute right-0 top-0 w-72 h-72 bg-red-600/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-5xl mx-auto text-center">

          <span className="text-red-500 font-bold tracking-[5px]">
            MITIENDAPUMATITO
          </span>

          <h2 className="text-white text-4xl md:text-6xl font-black mt-6">
            TU ESTILO.
            <span className="text-red-600"> TU ENERGÍA.</span>
          </h2>

          <p className="text-gray-300 mt-6 text-lg">
            Prepárate para destacar con nuestra colección deportiva.
          </p>

          <div className="w-24 h-1 bg-red-600 mx-auto mt-9"></div>

        </div>
      </section>

    </main>
  );
}
