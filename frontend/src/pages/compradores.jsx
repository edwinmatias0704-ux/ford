

import { useEffect, useState } from "react";

function Compradores() {

  const API = "https://ford-9i2i.onrender.com/compradores";

  const [compradores, setCompradores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  const [busqueda, setBusqueda] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // FORMATEAR FECHA
  const formatearFecha = (fecha) => {
    if (!fecha) return "Sin fecha";

    const fechaValida = new Date(fecha);

    if (isNaN(fechaValida.getTime())) {
      return "Fecha no disponible";
    }

    return fechaValida.toLocaleString("es-MX", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // OBTENER COMPRADORES
  const obtenerCompradores = async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await fetch(API);
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.mensaje || "Error al obtener compradores"
        );
      }

      if (!Array.isArray(datos)) {
        throw new Error("El servidor no devolvió una lista de compradores.");
      }

      setCompradores(datos);

    } catch (err) {
      console.error("Error al consultar compradores:", err);

      setError(
        "No se pudieron cargar los compradores. Verifica la conexión con Render y Aiven."
      );

    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerCompradores();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setApellido("");
    setCorreo("");
    setTelefono("");
    setIdEditar(null);
  };

  // REGISTRAR O ACTUALIZAR COMPRADOR
  const guardarComprador = async (e) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    const comprador = {
      nombre: nombre.trim(),
      apellido: apellido.trim(),
      correo: correo.trim(),
      telefono: telefono.trim()
    };

    if (
      !comprador.nombre ||
      !comprador.apellido ||
      !comprador.correo ||
      !comprador.telefono
    ) {
      setError("Completa todos los campos obligatorios.");
      return;
    }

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

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje ||
          resultado.error ||
          "No se pudo guardar el comprador."
        );
      }

      setMensaje(
        resultado.mensaje ||
        (idEditar
          ? "Comprador actualizado correctamente."
          : "Comprador registrado correctamente.")
      );

      limpiarFormulario();

      await obtenerCompradores();

    } catch (err) {
      console.error("Error al guardar comprador:", err);
      setError(err.message);
    }
  };

  // CARGAR DATOS PARA EDITAR
  const editarComprador = (comprador) => {

    setNombre(comprador.nombre || "");
    setApellido(comprador.apellido || "");
    setCorreo(comprador.correo || "");
    setTelefono(comprador.telefono || "");
    setIdEditar(comprador.idcomprador);

    setMensaje("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR COMPRADOR
  const eliminarComprador = async (id) => {

    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este comprador?"
    );

    if (!confirmar) return;

    setMensaje("");
    setError("");

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje ||
          resultado.error ||
          "No se pudo eliminar el comprador."
        );
      }

      setMensaje(
        resultado.mensaje || "Comprador eliminado correctamente."
      );

      if (idEditar === id) {
        limpiarFormulario();
      }

      await obtenerCompradores();

    } catch (err) {
      console.error("Error al eliminar comprador:", err);
      setError(err.message);
    }
  };

  // BUSCAR COMPRADOR POR ID
  const compradoresFiltrados = compradores.filter((comprador) =>
    String(comprador.idcomprador).includes(busqueda.trim())
  );

  return (

    <section
      id="compradores"
      className="min-h-screen p-8 bg-[#080808] text-white"
    >

      <div className="max-w-6xl mx-auto">

        {/* ENCABEZADO */}

        <h2 className="text-3xl font-bold mb-2">
          ADMINISTRACIÓN DE COMPRADORES
        </h2>

        <p className="text-gray-400 mb-8">
          Sistema de administración de compradores Ford.
        </p>

        {/* FORMULARIO */}

        <div className="bg-[#151515] border border-gray-800 rounded-xl p-6 mb-8">

          <h3 className="text-xl font-bold mb-5">
            {idEditar ? "Modificar comprador" : "Registrar comprador"}
          </h3>

          <form onSubmit={guardarComprador}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2">Nombre</label>
                <input
                  type="text"
                  placeholder="Nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full p-3 rounded-lg bg-[#080808] border border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block mb-2">Apellido</label>
                <input
                  type="text"
                  placeholder="Apellido"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  className="w-full p-3 rounded-lg bg-[#080808] border border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block mb-2">Correo electrónico</label>
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="w-full p-3 rounded-lg bg-[#080808] border border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block mb-2">Teléfono</label>
                <input
                  type="tel"
                  placeholder="Teléfono"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="w-full p-3 rounded-lg bg-[#080808] border border-gray-700 text-white"
                  required
                />
              </div>

            </div>

            {/* BOTONES */}

            <div className="flex flex-wrap gap-3 mt-6">

              <button
                type="submit"
                className="bg-[#003478] hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
              >
                {idEditar ? "Actualizar comprador" : "Registrar comprador"}
              </button>

              <button
                type="button"
                onClick={() => {
                  limpiarFormulario();
                  setMensaje("");
                  setError("");
                }}
                className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg font-semibold"
              >
                Limpiar
              </button>

            </div>

          </form>
        </div>

        {/* MENSAJES */}

        {mensaje && (
          <div className="bg-green-900 text-green-200 p-4 rounded-lg mb-5">
            {mensaje}
          </div>
        )}

        {error && (
          <div className="bg-red-900 text-red-200 p-4 rounded-lg mb-5">
            {error}
          </div>
        )}

        {/* BUSCADOR */}

        <div className="bg-[#151515] border border-gray-800 rounded-xl p-6 mb-8">

          <h3 className="text-xl font-bold mb-5">
            Buscar comprador por ID
          </h3>

          <div className="flex flex-col sm:flex-row gap-3">

            <input
              type="number"
              placeholder="Escribe el ID del comprador"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="flex-1 p-3 rounded-lg bg-[#080808] border border-gray-700 text-white"
            />

            <button
              type="button"
              onClick={() => setBusqueda("")}
              className="bg-[#003478] hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
            >
              Mostrar todos
            </button>

          </div>
        </div>

        {/* TABLA */}

        <div className="bg-[#151515] border border-gray-800 rounded-xl p-6 overflow-x-auto">

          <h3 className="text-xl font-bold mb-5">
            Lista de compradores
          </h3>

          {cargando && (
            <p className="text-gray-400 mb-4">
              Cargando compradores...
            </p>
          )}

          <table className="w-full text-left border-collapse">

            <thead>
              <tr className="bg-[#003478]">

                <th className="p-3">ID</th>
                <th className="p-3">Nombre</th>
                <th className="p-3">Apellido</th>
                <th className="p-3">Correo</th>
                <th className="p-3">Teléfono</th>
                <th className="p-3">Fecha de registro</th>
                <th className="p-3">Acciones</th>

              </tr>
            </thead>

            <tbody>

              {compradoresFiltrados.map((comprador) => (

                <tr
                  key={comprador.idcomprador}
                  className="border-b border-gray-700 hover:bg-[#202020]"
                >

                  <td className="p-3">
                    {comprador.idcomprador}
                  </td>

                  <td className="p-3">
                    {comprador.nombre}
                  </td>

                  <td className="p-3">
                    {comprador.apellido}
                  </td>

                  <td className="p-3">
                    {comprador.correo}
                  </td>

                  <td className="p-3">
                    {comprador.telefono || "Sin teléfono"}
                  </td>

                  <td className="p-3 whitespace-nowrap text-gray-300">
                    {formatearFecha(comprador.fecha_registro)}
                  </td>

                  <td className="p-3">

                    <div className="flex flex-wrap gap-2">

                      <button
                        type="button"
                        onClick={() => editarComprador(comprador)}
                        className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-lg font-bold"
                      >
                        Modificar
                      </button>

                      <button
                        type="button"
                        onClick={() => eliminarComprador(comprador.idcomprador)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold"
                      >
                        Eliminar
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {!cargando && compradoresFiltrados.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-6 text-gray-400"
                  >
                    {busqueda
                      ? "No se encontraron compradores con ese ID."
                      : "No hay compradores registrados."}
                  </td>
                </tr>
              )}

            </tbody>

          </table>

          <p className="text-gray-400 text-sm mt-4">
            Resultados encontrados: {compradoresFiltrados.length}
          </p>

        </div>

      </div>

    </section>
  );
}

export default Compradores;
