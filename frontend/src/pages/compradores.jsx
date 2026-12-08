
import { useEffect, useState } from "react";

function Compradores() {
  const API = "http://localhost:3001/compradores";

  const [compradores, setCompradores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  const [busqueda, setBusqueda] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  // Obtener compradores
  const obtenerCompradores = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch(API);
      if (!respuesta.ok) throw new Error("Error al obtener compradores");

      const datos = await respuesta.json();
      setCompradores(datos);
    } catch (error) {
      setMensaje("No se pudieron cargar los compradores.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerCompradores();
  }, []);

  // Limpiar formulario
  const limpiarFormulario = () => {
    setNombre("");
    setApellido("");
    setCorreo("");
    setTelefono("");
    setIdEditar(null);
  };

  // Registrar o actualizar comprador
  const guardarComprador = async (e) => {
    e.preventDefault();

    const comprador = {
      nombre,
      apellido,
      correo,
      telefono
    };

    try {
      const respuesta = await fetch(
        idEditar ? `${API}/${idEditar}` : API,
        {
          method: idEditar ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(comprador)
        }
      );

      if (!respuesta.ok) {
        throw new Error("No se pudo guardar el comprador");
      }

      setMensaje(
        idEditar
          ? "Comprador actualizado correctamente."
          : "Comprador registrado correctamente."
      );

      limpiarFormulario();
      obtenerCompradores();
    } catch (error) {
      setMensaje("Ocurrió un error al guardar el comprador.");
    }
  };

  // Cargar datos para editar
  const editarComprador = (comprador) => {
    setNombre(comprador.nombre);
    setApellido(comprador.apellido);
    setCorreo(comprador.correo);
    setTelefono(comprador.telefono);
    setIdEditar(comprador.idcomprador);
    setMensaje("");
  };

  // Eliminar comprador
  const eliminarComprador = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este comprador?")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo eliminar");
      }

      setMensaje("Comprador eliminado correctamente.");
      obtenerCompradores();
    } catch (error) {
      setMensaje("Ocurrió un error al eliminar el comprador.");
    }
  };

  // Buscar únicamente por ID
  const compradoresFiltrados = compradores.filter((comprador) =>
    String(comprador.idcomprador)
      .includes(busqueda.trim())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-center text-blue-400 mb-8">
          Administración de Compradores
        </h1>

        {/* Formulario */}
        <div className="bg-slate-900 p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-5 text-blue-300">
            {idEditar ? "Editar comprador" : "Registrar comprador"}
          </h2>

          <form
            onSubmit={guardarComprador}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
              required
            />

            <input
              type="text"
              placeholder="Apellido"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
              className="p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
              required
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              className="p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
              required
            />

            <input
              type="tel"
              placeholder="Teléfono"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              className="p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
              required
            />

            <div className="md:col-span-2 flex flex-wrap gap-3">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
              >
                {idEditar ? "Actualizar comprador" : "Registrar comprador"}
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
                className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg"
              >
                Limpiar
              </button>
            </div>
          </form>
        </div>

        {/* Mensaje */}
        {mensaje && (
          <div className="bg-blue-900 text-blue-200 p-3 rounded-lg mb-5">
            {mensaje}
          </div>
        )}

        {/* Búsqueda por ID */}
        <div className="bg-slate-900 p-5 rounded-xl mb-6">
          <h2 className="text-lg font-semibold mb-3 text-blue-300">
            Buscar comprador por ID
          </h2>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="number"
              placeholder="Escribe el ID del comprador"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="flex-1 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
            />

            <button
              type="button"
              onClick={() => setBusqueda("")}
              className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg"
            >
              Mostrar todos
            </button>
          </div>
        </div>

        {/* Tabla */}
        <div className="bg-slate-900 rounded-xl overflow-x-auto shadow-lg">
          <table className="w-full text-left">
            <thead className="bg-blue-700">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Nombre</th>
                <th className="p-4">Apellido</th>
                <th className="p-4">Correo</th>
                <th className="p-4">Teléfono</th>
                <th className="p-4">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan="6" className="p-5 text-center">
                    Cargando compradores...
                  </td>
                </tr>
              ) : compradoresFiltrados.length > 0 ? (
                compradoresFiltrados.map((comprador) => (
                  <tr
                    key={comprador.idcomprador}
                    className="border-b border-slate-700 hover:bg-slate-800"
                  >
                    <td className="p-4">
                      {comprador.idcomprador}
                    </td>

                    <td className="p-4">
                      {comprador.nombre}
                    </td>

                    <td className="p-4">
                      {comprador.apellido}
                    </td>

                    <td className="p-4">
                      {comprador.correo}
                    </td>

                    <td className="p-4">
                      {comprador.telefono}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => editarComprador(comprador)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-2 rounded-lg"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() =>
                            eliminarComprador(comprador.idcomprador)
                          }
                          className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-5 text-center text-gray-400">
                    No se encontraron compradores con ese ID.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Compradores;
