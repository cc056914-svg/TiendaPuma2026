
import { useEffect, useState } from "react";

function Provedor() {
    const [fabricantes, setFabricantes] = useState([]);

    const [formulario, setFormulario] = useState({
        nombre: "",
        pais: "",
        fecha_fundacion: ""
    });

    const [idEditar, setIdEditar] = useState(null);
    const [buscarId, setBuscarId] = useState("");
    const [fabricantesFiltrados, setFabricantesFiltrados] = useState(null);
    const [cargando, setCargando] = useState(false);

    const API = "http://localhost:3001/fabricantes";

    // CONSULTAR FABRICANTES AL ABRIR LA SECCIÓN
    useEffect(() => {
        let activo = true;

        const cargarFabricantes = async () => {
            try {
                const respuesta = await fetch(API);

                if (!respuesta.ok) {
                    throw new Error("No se pudieron consultar los fabricantes");
                }

                const datos = await respuesta.json();

                if (activo) {
                    setFabricantes(datos);
                }
            } catch (error) {
                console.error("Error al consultar fabricantes:", error);
            }
        };

        cargarFabricantes();

        return () => {
            activo = false;
        };
    }, []);

    // ACTUALIZAR TABLA
    const obtenerFabricantes = async () => {
        try {
            const respuesta = await fetch(API);

            if (!respuesta.ok) {
                throw new Error("No se pudieron consultar los fabricantes");
            }

            const datos = await respuesta.json();

            setFabricantes(datos);
            setFabricantesFiltrados(null);

        } catch (error) {
            console.error("Error al actualizar fabricantes:", error);
            alert(error.message);
        }
    };

    // BUSCAR FABRICANTE POR ID
    const buscarFabricante = () => {
        if (buscarId.trim() === "") {
            alert("Ingresa el ID del fabricante");
            return;
        }

        const encontrado = fabricantes.find(
            (fabricante) =>
                String(fabricante.idfabricante) === buscarId.trim()
        );

        if (encontrado) {
            setFabricantesFiltrados([encontrado]);
        } else {
            setFabricantesFiltrados([]);
            alert("No se encontró ningún fabricante con ese ID");
        }
    };

    // MOSTRAR TODOS
    const mostrarTodos = () => {
        setBuscarId("");
        setFabricantesFiltrados(null);
    };

    // CAPTURAR DATOS
    const manejarCambio = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    };

    // LIMPIAR FORMULARIO
    const limpiarFormulario = () => {
        setFormulario({
            nombre: "",
            pais: "",
            fecha_fundacion: ""
        });

        setIdEditar(null);
    };

    // GUARDAR O ACTUALIZAR FABRICANTE
    const guardarFabricante = async (e) => {
        e.preventDefault();

        if (!formulario.nombre.trim() || !formulario.pais.trim()) {
            alert("Completa el nombre y el país del fabricante");
            return;
        }

        const metodo = idEditar ? "PUT" : "POST";
        const url = idEditar ? `${API}/${idEditar}` : API;

        const datosEnviar = {
            nombre: formulario.nombre.trim(),
            pais: formulario.pais.trim(),
            fecha_fundacion: formulario.fecha_fundacion || null
        };

        try {
            setCargando(true);

            const respuesta = await fetch(url, {
                method: metodo,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosEnviar)
            });

            const resultado = await respuesta.json().catch(() => ({}));

            if (!respuesta.ok) {
                throw new Error(
                    resultado.mensaje ||
                    resultado.error ||
                    "No se pudo guardar el fabricante"
                );
            }

            alert(
                idEditar
                    ? "Fabricante actualizado correctamente"
                    : "Fabricante agregado correctamente"
            );

            limpiarFormulario();
            await obtenerFabricantes();

        } catch (error) {
            console.error("Error al guardar fabricante:", error);
            alert("Error: " + error.message);

        } finally {
            setCargando(false);
        }
    };

    // EDITAR FABRICANTE
    const editarFabricante = (fabricante) => {
        setIdEditar(fabricante.idfabricante);

        setFormulario({
            nombre: fabricante.nombre || "",
            pais: fabricante.pais || "",
            fecha_fundacion: fabricante.fecha_fundacion
                ? String(fabricante.fecha_fundacion).slice(0, 10)
                : ""
        });
    };

    // ELIMINAR FABRICANTE
    const eliminarFabricante = async (id) => {
        if (!window.confirm("¿Deseas eliminar este fabricante?")) {
            return;
        }

        try {
            const respuesta = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            const resultado = await respuesta.json().catch(() => ({}));

            if (!respuesta.ok) {
                throw new Error(
                    resultado.mensaje ||
                    resultado.error ||
                    "No se pudo eliminar el fabricante"
                );
            }

            alert("Fabricante eliminado correctamente");

            await obtenerFabricantes();

        } catch (error) {
            console.error("Error al eliminar fabricante:", error);
            alert("Error: " + error.message);
        }
    };

    // LISTA QUE SE MOSTRARÁ EN LA TABLA
    const listaMostrar = fabricantesFiltrados === null
        ? fabricantes
        : fabricantesFiltrados;

    return (
        <section
            id="fabricantes"
            className="min-h-screen scroll-mt-40 p-8 bg-slate-100"
        >
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
                CRUD FABRICANTES
            </h2>

            <p className="text-slate-600 mb-6">
                Administración de fabricantes de la tienda Puma.
            </p>

            {/* BUSCAR POR ID */}
            <div className="bg-white p-5 rounded-xl shadow-md mb-8">
                <h3 className="text-lg font-bold text-slate-800 mb-3">
                    Buscar fabricante por ID
                </h3>

                <div className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="number"
                        min="1"
                        placeholder="Ingresa el ID del fabricante"
                        value={buscarId}
                        onChange={(e) => setBuscarId(e.target.value)}
                        className="border p-3 rounded-lg flex-1"
                    />

                    <button
                        type="button"
                        onClick={buscarFabricante}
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
                onSubmit={guardarFabricante}
                className="bg-white p-6 rounded-xl shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4"
            >
                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre del fabricante"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    required
                    className="border p-3 rounded-lg"
                />

                <input
                    type="text"
                    name="pais"
                    placeholder="País"
                    value={formulario.pais}
                    onChange={manejarCambio}
                    required
                    className="border p-3 rounded-lg"
                />

                <input
                    type="date"
                    name="fecha_fundacion"
                    value={formulario.fecha_fundacion}
                    onChange={manejarCambio}
                    className="border p-3 rounded-lg"
                />

                <button
                    type="submit"
                    disabled={cargando}
                    className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 disabled:opacity-50"
                >
                    {cargando
                        ? "Guardando..."
                        : idEditar
                            ? "Actualizar fabricante"
                            : "Guardar fabricante"}
                </button>

                {idEditar && (
                    <button
                        type="button"
                        onClick={limpiarFormulario}
                        className="bg-gray-500 text-white p-3 rounded-lg"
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
                            <th className="p-4">Fabricante</th>
                            <th className="p-4">País</th>
                            <th className="p-4">Fecha de fundación</th>
                            <th className="p-4">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {listaMostrar.map((fabricante) => (
                            <tr
                                key={fabricante.idfabricante}
                                className="border-b"
                            >
                                <td className="p-4">
                                    {fabricante.idfabricante}
                                </td>

                                <td className="p-4">
                                    {fabricante.nombre}
                                </td>

                                <td className="p-4">
                                    {fabricante.pais}
                                </td>

                                <td className="p-4">
                                    {fabricante.fecha_fundacion
                                        ? String(fabricante.fecha_fundacion).slice(0, 10)
                                        : "No especificada"}
                                </td>

                                <td className="p-4">
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => editarFabricante(fabricante)}
                                            className="bg-blue-600 text-white px-3 py-2 rounded-lg"
                                        >
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => eliminarFabricante(fabricante.idfabricante)}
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
                                    No se encontraron fabricantes.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default Provedor;
