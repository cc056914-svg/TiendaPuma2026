
export default function misionvision() {
  return (
    <section
      id="mision-vision"
      className="bg-black text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold uppercase">
            Misión y <span className="text-red-600">Visión</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Conoce nuestros objetivos y hacia dónde queremos llegar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* MISIÓN */}
          <div className="bg-zinc-900 border border-red-600 rounded-2xl p-8 hover:scale-105 transition duration-300">
            <div className="text-5xl mb-5">🎯</div>

            <h3 className="text-3xl font-bold text-red-600 mb-5">
              Nuestra Misión
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              Ofrecer productos deportivos de calidad, como calzado,
              ropa y accesorios, que brinden comodidad, estilo y
              funcionalidad a nuestros clientes. Buscamos satisfacer
              sus necesidades mediante una variedad de artículos que
              acompañen sus actividades deportivas y su vida cotidiana.
            </p>
          </div>

          {/* VISIÓN */}
          <div className="bg-zinc-900 border border-red-600 rounded-2xl p-8 hover:scale-105 transition duration-300">
            <div className="text-5xl mb-5">🚀</div>

            <h3 className="text-3xl font-bold text-red-600 mb-5">
              Nuestra Visión
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              Ser una tienda deportiva reconocida por la variedad y
              calidad de sus productos, ofreciendo una experiencia de
              compra confiable y accesible. Aspiramos a crecer y
              mantenernos como una opción preferida para quienes
              buscan productos deportivos.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
