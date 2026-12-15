
import { useEffect, useState } from "react";

function Articulos() {
    const API = `${import.meta.env.VITE_API_URL}/articulos`;
const API_FABRICANTES = `${import.meta.env.VITE_API_URL}/fabricantes`;

    const [articulos, setArticulos] = useState([]);
    const [fabricantes, setFabricantes] = useState([]);
    const [cargando, setCargando] = useState(false);

    const [formulario, setFormulario] = useState({
        nombre: "",
        precio: "",
        idfabricante: ""
    });

    const [idEditar, setIdEditar] = useState(null);
    const [buscarId, setBuscarId] = useState("");
    const [articulosFiltrados, setArticulosFiltrados] = useState(null);

    // CONSULTAR ARTICULOS
    const obtenerArticulos = async () => {
        try {
            const respuesta = await fetch(API);

            if (!respuesta.ok) {
                throw new Error("Error al consultar artículos");
            }

            const datos = await respuesta.json();

            setArticulos(Array.isArray(datos) ? datos : []);
            setArticulosFiltrados(null);

        } catch (error) {
            console.error("Error al consultar artículos:", error);
        }
    };

    // CONSULTAR FABRICANTES
    const obtenerFabricantes = async () => {
        try {
            const respuesta = await fetch(API_FABRICANTES);

            if (!respuesta.ok) {
                throw new Error("Error al consultar fabricantes");
            }

            const datos = await respuesta.json();

            setFabricantes(Array.isArray(datos) ? datos : []);

        } catch (error) {
            console.error("Error al consultar fabricantes:", error);
        }
    };

    // CARGAR DATOS AL ABRIR LA PAGINA
   
useEffect(() => {
    let componenteActivo = true;

    async function cargarDatosIniciales() {
        try {
            const [resArticulos, resFabricantes] = await Promise.all([
                fetch(API),
                fetch(API_FABRICANTES)
            ]);

            if (!resArticulos.ok || !resFabricantes.ok) {
                throw new Error("No se pudieron consultar los datos");
            }

            const [datosArticulos, datosFabricantes] = await Promise.all([
                resArticulos.json(),
                resFabricantes.json()
            ]);

            if (componenteActivo) {
                setArticulos(datosArticulos);
                setFabricantes(datosFabricantes);
                setArticulosFiltrados(null);
            }

        } catch (error) {
            console.error("Error al consultar los datos:", error);
        }
    }

    cargarDatosIniciales();

    return () => {
        componenteActivo = false;
    };
}, []);


    // ACTUALIZAR DATOS
    const obtenerDatos = async () => {
        await Promise.all([
            obtenerArticulos(),
            obtenerFabricantes()
        ]);
    };

    // CAPTURAR DATOS DEL FORMULARIO
    const manejarCambio = (e) => {
        const { name, value } = e.target;

        setFormulario((anterior) => ({
            ...anterior,
            [name]: value
        }));
    };

    // BUSCAR ARTICULO POR ID
    const buscarArticulo = () => {
        if (!buscarId.trim()) {
            alert("Ingresa el ID del artículo");
            return;
        }

        const encontrado = articulos.find(
            (articulo) =>
                String(articulo.idarticulo) === buscarId.trim()
        );

        if (encontrado) {
            setArticulosFiltrados([encontrado]);
        } else {
            setArticulosFiltrados([]);
            alert("No se encontró ningún artículo con ese ID");
        }
    };

    // MOSTRAR TODOS
    const mostrarTodos = () => {
        setBuscarId("");
        setArticulosFiltrados(null);
    };

    // LIMPIAR FORMULARIO
    const limpiarFormulario = () => {
        setFormulario({
            nombre: "",
            precio: "",
            idfabricante: ""
        });

        setIdEditar(null);
    };

    // GUARDAR O ACTUALIZAR ARTICULO
    const guardarArticulo = async (e) => {
        e.preventDefault();

        if (!formulario.nombre.trim()) {
            alert("Ingresa el nombre del artículo");
            return;
        }

        if (!formulario.precio || Number(formulario.precio) <= 0) {
            alert("Ingresa un precio válido");
            return;
        }

        if (!formulario.idfabricante) {
            alert("Selecciona un fabricante");
            return;
        }

        const datos = {
            nombre: formulario.nombre.trim(),
            precio: Number(formulario.precio),
            idfabricante: Number(formulario.idfabricante)
        };

        const metodo = idEditar ? "PUT" : "POST";
        const url = idEditar ? `${API}/${idEditar}` : API;

        try {
            setCargando(true);

            const respuesta = await fetch(url, {
                method: metodo,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    resultado.error || resultado.mensaje ||
                    "No se pudo guardar el artículo"
                );
            }

            alert(resultado.mensaje || "Artículo guardado correctamente");

            limpiarFormulario();

            // VOLVER A CONSULTAR LOS ARTICULOS GUARDADOS
            await obtenerDatos();

        } catch (error) {
            console.error("Error al guardar:", error);
            alert("Error: " + error.message);

        } finally {
            setCargando(false);
        }
    };

    // EDITAR ARTICULO
    const editarArticulo = (articulo) => {
        setIdEditar(articulo.idarticulo);

        setFormulario({
            nombre: articulo.nombre,
            precio: articulo.precio,
            idfabricante: String(articulo.idfabricante)
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // ELIMINAR ARTICULO
    const eliminarArticulo = async (id) => {
        if (!window.confirm("¿Deseas eliminar este artículo?")) {
            return;
        }

        try {
            const respuesta = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    resultado.error || "No se pudo eliminar el artículo"
                );
            }

            alert(resultado.mensaje || "Artículo eliminado correctamente");

            if (idEditar === id) {
                limpiarFormulario();
            }

            await obtenerDatos();

        } catch (error) {
            console.error("Error al eliminar:", error);
            alert("Error: " + error.message);
        }
    };

    // LISTA QUE SE MUESTRA
    const listaMostrar = articulosFiltrados === null
        ? articulos
        : articulosFiltrados;

    return (
        <section
            id="articulos"
            className="min-h-screen scroll-mt-40 p-8 bg-slate-100"
        >
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
                CRUD ARTÍCULOS
            </h2>

            <p className="text-slate-600 mb-6">
                Administración de artículos de la tienda Puma.
            </p>

            {/* BUSCAR POR ID */}
            <div className="bg-white p-5 rounded-xl shadow-md mb-8">
                <h3 className="text-lg font-bold text-slate-800 mb-3">
                    Buscar artículo por ID
                </h3>

                <div className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="number"
                        min="1"
                        placeholder="Ingresa el ID del artículo"
                        value={buscarId}
                        onChange={(e) => setBuscarId(e.target.value)}
                        className="border p-3 rounded-lg flex-1"
                    />

                    <button
                        type="button"
                        onClick={buscarArticulo}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                    >
                        Buscar
                    </button>

                    <button
                        type="button"
                        onClick={mostrarTodos}
                        className="bg-slate-600 text-white px-6 py-3 rounded-lg hover:bg-slate-700"
                    >
                        Mostrar todos
                    </button>
                </div>
            </div>

            {/* FORMULARIO */}
            <form
                onSubmit={guardarArticulo}
                className="bg-white p-6 rounded-xl shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4"
            >
                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre del artículo"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    required
                    className="border p-3 rounded-lg"
                />

                <input
                    type="number"
                    name="precio"
                    placeholder="Precio"
                    min="0.01"
                    step="0.01"
                    value={formulario.precio}
                    onChange={manejarCambio}
                    required
                    className="border p-3 rounded-lg"
                />

                <select
                    name="idfabricante"
                    value={formulario.idfabricante}
                    onChange={manejarCambio}
                    required
                    className="border p-3 rounded-lg"
                >
                    <option value="">
                        Selecciona un fabricante
                    </option>

                    {fabricantes.map((fabricante) => (
                        <option
                            key={fabricante.idfabricante}
                            value={fabricante.idfabricante}
                        >
                            {fabricante.nombre}
                        </option>
                    ))}
                </select>

                <button
                    type="submit"
                    disabled={cargando || fabricantes.length === 0}
                    className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 disabled:opacity-50"
                >
                    {cargando
                        ? "Guardando..."
                        : idEditar
                            ? "Actualizar artículo"
                            : "Guardar artículo"}
                </button>

                {idEditar && (
                    <button
                        type="button"
                        onClick={limpiarFormulario}
                        className="bg-gray-500 text-white p-3 rounded-lg hover:bg-gray-600"
                    >
                        Cancelar edición
                    </button>
                )}
            </form>

            {/* TABLA */}
            <div className="overflow-x-auto bg-white rounded-xl shadow-md">
                <table className="w-full text-left">
                    <thead className="bg-slate-800 text-white">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Artículo</th>
                            <th className="p-4">Precio</th>
                            <th className="p-4">Fabricante</th>
                            <th className="p-4">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {listaMostrar.map((articulo) => (
                            <tr
                                key={articulo.idarticulo}
                                className="border-b"
                            >
                                <td className="p-4">
                                    {articulo.idarticulo}
                                </td>

                                <td className="p-4">
                                    {articulo.nombre}
                                </td>

                                <td className="p-4">
                                    ${Number(articulo.precio).toFixed(2)}
                                </td>

                                <td className="p-4">
                                    {articulo.fabricante || "Sin fabricante"}
                                </td>

                                <td className="p-4">
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => editarArticulo(articulo)}
                                            className="bg-blue-600 text-white px-3 py-2 rounded-lg"
                                        >
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => eliminarArticulo(articulo.idarticulo)}
                                            className="bg-red-600 text-white px-3 py-2 rounded-lg"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {listaMostrar.length === 0 && (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="p-6 text-center text-gray-500"
                                >
                                    No se encontraron artículos.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default Articulos;
