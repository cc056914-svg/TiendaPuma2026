
export default function Avisoprivacidad() {
  return (
    <section
      id="aviso-privacidad"
      className="bg-zinc-950 text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">
          <span className="text-red-600 font-bold tracking-widest">
            INFORMACIÓN LEGAL
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Aviso de <span className="text-red-600">Privacidad</span>
          </h2>

          <p className="text-gray-400 mt-4">
            La Tienda Puma se preocupa por la privacidad y protección
            de los datos personales de sus usuarios.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-8">

          <div>
            <h3 className="text-xl font-bold text-red-500 mb-3">
              1. Responsable de los datos personales
            </h3>
            <p className="text-gray-300 leading-relaxed">
              La Tienda Puma es responsable del uso y protección
              de los datos personales que los usuarios proporcionen
              mediante los formularios y medios de contacto de esta página.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-red-500 mb-3">
              2. Datos personales que se pueden recopilar
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Podemos solicitar información como nombre, correo
              electrónico y los datos necesarios para atender
              las consultas de los usuarios.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-red-500 mb-3">
              3. Finalidad del uso de los datos
            </h3>
            <p className="text-gray-300 leading-relaxed">
              La información se utiliza para responder preguntas,
              brindar atención al cliente, proporcionar información
              sobre productos y dar seguimiento a las solicitudes.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-red-500 mb-3">
              4. Protección de la información
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Se procurarán medidas de seguridad administrativas,
              técnicas y físicas para proteger los datos personales
              contra el uso o acceso no autorizado.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-red-500 mb-3">
              5. Derechos de los usuarios
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Los usuarios pueden solicitar información sobre sus
              datos personales, así como pedir su acceso, rectificación,
              cancelación u oponerse a su tratamiento, conforme a la
              legislación aplicable.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-red-500 mb-3">
              6. Cambios al aviso de privacidad
            </h3>
            <p className="text-gray-300 leading-relaxed">
              La Tienda Puma podrá actualizar este aviso cuando
              sea necesario. Las modificaciones se publicarán en
              esta misma sección.
            </p>
          </div>

          <div className="border-t border-zinc-700 pt-6">
            <h3 className="text-xl font-bold text-red-500 mb-3">
              7. Contacto
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Para dudas relacionadas con este aviso o el tratamiento
              de datos personales, puedes comunicarte mediante nuestra
              sección de contacto.
            </p>

            <a
              href="#contacto"
              className="inline-block mt-5 bg-red-600 hover:bg-red-700
              text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              Ir a Contacto
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
