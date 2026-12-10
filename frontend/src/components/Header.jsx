
import { useState } from "react";

import Provedor from "../pages/Proveedor";
import Articulos from "../pages/Articulos";

export function Header() {
  const [ventanaActiva, setVentanaActiva] = useState("");

  const enlaces = [
    { nombre: "Inicio", id: "inicio" },
    { nombre: "Sobre Nosotros", id: "sobre-nosotros" },
    { nombre: "Misión y Visión", id: "mision-vision" },
    { nombre: "Servicios y Productos", id: "servicios-productos" },
    { nombre: "Clientes y Aliados", id: "clientes-aliados" },
    { nombre: "Galería", id: "galeria" },
    { nombre: "Testimonios", id: "testimonios" },
    { nombre: "Contacto", id: "contacto" },
    { nombre: "Redes Sociales", id: "redes-sociales" },
    { nombre: "Aviso de Privacidad", id: "aviso-privacidad" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-black shadow-xl shadow-red-950/40">

        {/* ENCABEZADO PRINCIPAL */}
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between border-b border-zinc-800">

          {/* TÍTULO */}
          <a href="#inicio" className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-wider">
              TIENDA <span className="text-red-600">PUMA</span>
            </h1>

            <p className="text-xs text-gray-400 tracking-widest mt-1">
              ESTILO • DEPORTE • CALIDAD
            </p>
          </a>

          {/* LOGOTIPO A LA DERECHA */}
          <a
            href="#inicio"
            aria-label="Ir al inicio"
            className="flex items-center justify-center"
          >
            <img
              src="/imagenes/logo3.jpg"
              alt="Logotipo de Tienda Puma"
              className="w-20 h-20 md:w-24 md:h-24 object-contain hover:scale-110 transition duration-300"
            />
          </a>

        </div>

        {/* MENÚ PRINCIPAL */}
        <nav
          aria-label="Menú principal"
          className="bg-zinc-950 border-b-4 border-red-600"
        >
          <div className="max-w-full px-3 py-2 flex flex-nowrap justify-start xl:justify-center items-center gap-1 overflow-x-auto">

            {enlaces.map((enlace) => (
              <a
                key={enlace.id}
                href={`#${enlace.id}`}
                onClick={() => setVentanaActiva("")}
                className="shrink-0 text-gray-200 text-xs font-semibold px-2 py-3 rounded-md hover:bg-red-600 hover:text-white transition duration-300"
              >
                {enlace.nombre}
              </a>
            ))}

            {/* ADMINISTRACIÓN */}
            <button
              type="button"
              onClick={() => setVentanaActiva("administracion")}
              className="shrink-0 text-white text-xs font-semibold px-3 py-3 rounded-md bg-red-600 hover:bg-red-700 transition duration-300"
            >
              Administración
            </button>
          </div>
        </nav>
      </header>

      {/* PANTALLA FLOTANTE DE ADMINISTRACIÓN */}
      {ventanaActiva !== "" && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setVentanaActiva("")}
        >
          <div
            className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-zinc-900 border-2 border-red-600 rounded-2xl shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CERRAR */}
            <button
              type="button"
              onClick={() => setVentanaActiva("")}
              className="absolute top-3 right-4 z-20 text-gray-400 hover:text-red-500 text-3xl"
              aria-label="Cerrar ventana"
            >
              &times;
            </button>

            {/* MENÚ DE ADMINISTRACIÓN */}
            {ventanaActiva === "administracion" && (
              <>
                <h2 className="text-2xl font-extrabold text-white text-center mb-2">
                  ADMINISTRACIÓN
                </h2>

                <p className="text-gray-400 text-center mb-7">
                  Selecciona el apartado que deseas administrar.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setVentanaActiva("proveedor")}
                    className="bg-zinc-800 border border-red-600 rounded-xl p-6 text-white hover:bg-red-600 transition"
                  >
                    <span className="text-4xl block mb-3">👥</span>
                    <span className="font-bold text-lg">Proveedor</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVentanaActiva("articulos")}
                    className="bg-zinc-800 border border-red-600 rounded-xl p-6 text-white hover:bg-red-600 transition"
                  >
                    <span className="text-4xl block mb-3">📦</span>
                    <span className="font-bold text-lg">Artículos</span>
                  </button>
                </div>
              </>
            )}

            {/* CRUD PROVEEDOR */}
            {ventanaActiva === "proveedor" && (
              <>
                <button
                  type="button"
                  onClick={() => setVentanaActiva("administracion")}
                  className="mb-4 px-5 py-2 rounded-lg bg-zinc-700 text-white hover:bg-zinc-600 transition"
                >
                  Regresar
                </button>

                <Provedor />
              </>
            )}

            {/* CRUD ARTÍCULOS */}
            {ventanaActiva === "articulos" && (
              <>
                <button
                  type="button"
                  onClick={() => setVentanaActiva("administracion")}
                  className="mb-4 px-5 py-2 rounded-lg bg-zinc-700 text-white hover:bg-zinc-600 transition"
                >
                  Regresar
                </button>

                <Articulos />
              </>
            )}

            {/* BOTÓN CERRAR */}
            <div className="flex justify-end mt-6">
              <button
                type="button"
                onClick={() => setVentanaActiva("")}
                className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
              >
                Cerrar
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
