
export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* INFORMACIÓN */}
          <div>
            <h2 className="text-2xl font-black text-red-600">
              Tienda Puma
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Encuentra productos deportivos que combinan
              comodidad, calidad y estilo.
            </p>
          </div>

          {/* NAVEGACIÓN */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              NAVEGACIÓN
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#inicio" className="hover:text-red-500">
                  Inicio
                </a>
              </li>

              <li>
                <a href="#sobre-nosotros" className="hover:text-red-500">
                  SobreNosotros
                </a>
              </li>

               <li>
                <a href="#mision-vision" className="hover:text-red-500">
                  MisionVision
                </a>
              </li>

               <li>
                <a href="#servicios-productos" className="hover:text-red-500">
                  ServiosProductos
                </a>
              </li>

              <li>
                <a href="#clientes-aliados" className="hover:text-red-500">
                  ClientesAliados 
                </a>
              </li>

              <li>
                <a href="#galeria" className="hover:text-red-500">
                  Galeria  
                </a>
              </li>

               <li>
                <a href="#testimonios" className="hover:text-red-500">
                  Testimonios  
                </a>
              </li>

              <li>
                <a href="#contacto" className="hover:text-red-500">
                  Contacto  
                </a>
              </li>

               <li>
                <a href="#redes-sociales" className="hover:text-red-500">
                  RedesSociales
                </a>
              </li>

              <li>
                <a href="#aviso-privacidad" className="hover:text-red-500">
                  AvisoPrivacidad
                </a>
              </li>
              
            </ul>
          </div>

          {/* CONTACTO */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              CONTACTO
            </h3>

            <p className="text-gray-400">
              Tienda Puma
            </p>

            <p className="text-gray-400 mt-2">
              Tienda de productos deportivos
            </p>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center">

          <p className="text-gray-500 text-sm">
            © 2026 MiTiendaPuma Elaborada por: Cristopher. Alumno del: CECyTEM. Plantel: San Felipe de Progreso. Todos los derechos reservados.
          </p>

        </div>

      </div>

    </footer>
  );
}
