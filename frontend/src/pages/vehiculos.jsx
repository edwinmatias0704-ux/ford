
import { useEffect, useState } from "react";

function Vehiculos() {

  // CAMBIA ESTA DIRECCIÓN POR LA DE TU BACKEND EN RENDER
  const API = "https://ford-9i2i.onrender.com/vehiculos";

  const [vehiculos, setVehiculos] = useState([]);
  const [marca, setMarca] = useState("");
  const [año, setAño] = useState("");
  const [precio, setPrecio] = useState("");
  const [color, setColor] = useState("");
  const [idcomprador, setIdcomprador] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [busqueda, setBusqueda] = useState("");

  // CONSULTAR VEHICULOS
  const obtenerVehiculos = async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await fetch(API);

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.mensaje || "Error al consultar vehículos"
        );
      }

      if (!Array.isArray(datos)) {
        throw new Error("El servidor no devolvió una lista de vehículos.");
      }

      setVehiculos(datos);

    } catch (err) {
      console.error("Error al consultar vehículos:", err);

      setError(
        "No se pudieron cargar los vehículos. Verifica la conexión con Render y Aiven."
      );

    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerVehiculos();
  }, []);

  // BUSCAR VEHICULOS POR ID
  const vehiculosFiltrados = vehiculos.filter((vehiculo) =>
    String(vehiculo.idvehiculo).includes(busqueda.trim())
  );

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setMarca("");
    setAño("");
    setPrecio("");
    setColor("");
    setIdcomprador("");
    setIdEditar(null);
  };

  // REGISTRAR O ACTUALIZAR VEHICULO
  const guardarVehiculo = async (e) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    const datos = {
      marca: marca.trim(),
      año: Number(año),
      precio: Number(precio),
      color: color.trim(),
      idcomprador: idcomprador.trim()
        ? Number(idcomprador)
        : null
    };

    if (!datos.marca || !año || !precio) {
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
          body: JSON.stringify(datos)
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje ||
          resultado.error ||
          "Error al guardar el vehículo."
        );
      }

      setMensaje(
        resultado.mensaje || "Vehículo guardado correctamente."
      );

      limpiarFormulario();

      await obtenerVehiculos();

    } catch (err) {
      console.error("Error al guardar:", err);
      setError(err.message);
    }
  };

  // MODIFICAR VEHICULO
  const editarVehiculo = (vehiculo) => {

    setIdEditar(vehiculo.idvehiculo);
    setMarca(vehiculo.marca || "");
    setAño(vehiculo.año ?? "");
    setPrecio(vehiculo.precio ?? "");
    setColor(vehiculo.color || "");
    setIdcomprador(vehiculo.idcomprador ?? "");

    setMensaje("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR VEHICULO
  const eliminarVehiculo = async (id) => {

    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este vehículo?"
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
          "Error al eliminar el vehículo."
        );
      }

      setMensaje(
        resultado.mensaje || "Vehículo eliminado correctamente."
      );

      if (idEditar === id) {
        limpiarFormulario();
      }

      await obtenerVehiculos();

    } catch (err) {
      console.error("Error al eliminar:", err);
      setError(err.message);
    }
  };

  // DISEÑO DE LA PAGINA
  return (

    <section
      id="vehiculos"
      className="min-h-screen p-8 bg-[#080808] text-white"
    >

      <div className="max-w-6xl mx-auto">

        {/* ENCABEZADO */}

        <h2 className="text-3xl font-bold mb-2">
          ADMINISTRACIÓN DE VEHÍCULOS
        </h2>

        <p className="text-gray-400 mb-8">
          Sistema de administración de vehículos Ford.
        </p>

        {/* FORMULARIO */}

        <div className="bg-[#151515] border border-gray-800 rounded-xl p-6 mb-8">

          <h3 className="text-xl font-bold mb-5">
            {idEditar
              ? "Modificar vehículo"
              : "Registrar vehículo"}
          </h3>

          <form onSubmit={guardarVehiculo}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2">Marca</label>

                <input
                  type="text"
                  value={marca}
                  onChange={(e) => setMarca(e.target.value)}
                  placeholder="Ej. Ford"
                  required
                  className="w-full bg-[#080808] border border-gray-700 rounded-lg p-3 text-white"
                />
              </div>

              <div>
                <label className="block mb-2">Año</label>

                <input
                  type="number"
                  value={año}
                  onChange={(e) => setAño(e.target.value)}
                  placeholder="Ej. 2026"
                  min="1900"
                  max="2100"
                  required
                  className="w-full bg-[#080808] border border-gray-700 rounded-lg p-3 text-white"
                />
              </div>

              <div>
                <label className="block mb-2">Precio</label>

                <input
                  type="number"
                  value={precio}
                  onChange={(e) => setPrecio(e.target.value)}
                  placeholder="Precio del vehículo"
                  min="0.01"
                  step="0.01"
                  required
                  className="w-full bg-[#080808] border border-gray-700 rounded-lg p-3 text-white"
                />
              </div>

              <div>
                <label className="block mb-2">Color</label>

                <input
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="Color del vehículo"
                  className="w-full bg-[#080808] border border-gray-700 rounded-lg p-3 text-white"
                />
              </div>

              <div>
                <label className="block mb-2">
                  ID del comprador
                </label>

                <input
                  type="number"
                  value={idcomprador}
                  onChange={(e) => setIdcomprador(e.target.value)}
                  placeholder="ID del comprador (opcional)"
                  min="1"
                  className="w-full bg-[#080808] border border-gray-700 rounded-lg p-3 text-white"
                />
              </div>

            </div>

            {/* BOTONES */}

            <div className="flex flex-wrap gap-3 mt-6">

              <button
                type="submit"
                className="bg-[#003478] hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
              >
                {idEditar
                  ? "Actualizar vehículo"
                  : "Guardar vehículo"}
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

        {/* TABLA Y BUSCADOR */}

        <div className="bg-[#151515] border border-gray-800 rounded-xl p-6 overflow-x-auto">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-5">

            <h3 className="text-xl font-bold">
              Lista de vehículos
            </h3>

            <div className="flex flex-col sm:flex-row w-full md:w-auto gap-2">

              <input
                type="number"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por ID..."
                className="w-full md:w-72 bg-[#080808] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-blue-500"
              />

              <button
                type="button"
                onClick={() => setBusqueda(busqueda.trim())}
                className="bg-[#003478] hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
              >
                Buscar
              </button>

              <button
                type="button"
                onClick={() => setBusqueda("")}
                className="bg-gray-600 hover:bg-gray-700 px-4 py-3 rounded-lg font-semibold"
              >
                Mostrar todos
              </button>

            </div>

          </div>

          {cargando && (
            <p className="text-gray-400 mb-4">
              Cargando vehículos...
            </p>
          )}

          {/* TABLA */}

          <table className="w-full text-left border-collapse">

            <thead>
              <tr className="bg-[#003478]">

                <th className="p-3">ID Vehículo</th>
                <th className="p-3">Marca</th>
                <th className="p-3">Año</th>
                <th className="p-3">Precio</th>
                <th className="p-3">Color</th>
                <th className="p-3">ID Comprador</th>
                <th className="p-3">Acciones</th>

              </tr>
            </thead>

            <tbody>

              {vehiculosFiltrados.map((vehiculo) => (

                <tr
                  key={vehiculo.idvehiculo}
                  className="border-b border-gray-700 hover:bg-[#202020]"
                >

                  <td className="p-3">
                    {vehiculo.idvehiculo}
                  </td>

                  <td className="p-3">
                    {vehiculo.marca}
                  </td>

                  <td className="p-3">
                    {vehiculo.año}
                  </td>

                  <td className="p-3">
                    ${Number(vehiculo.precio).toLocaleString("es-MX")}
                  </td>

                  <td className="p-3">
                    {vehiculo.color || "Sin especificar"}
                  </td>

                  <td className="p-3">
                    {vehiculo.idcomprador || "Sin comprador"}
                  </td>

                  <td className="p-3">

                    <div className="flex flex-wrap gap-2">

                      <button
                        type="button"
                        onClick={() => editarVehiculo(vehiculo)}
                        className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-lg font-bold"
                      >
                        Modificar
                      </button>

                      <button
                        type="button"
                        onClick={() => eliminarVehiculo(vehiculo.idvehiculo)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold"
                      >
                        Eliminar
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {!cargando && vehiculosFiltrados.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-6 text-gray-400"
                  >
                    {busqueda
                      ? "No se encontraron vehículos con ese ID."
                      : "No hay vehículos registrados."}
                  </td>
                </tr>
              )}

            </tbody>

          </table>

          <p className="text-gray-400 text-sm mt-4">
            Resultados encontrados: {vehiculosFiltrados.length}
          </p>

        </div>

      </div>

    </section>
  );
}

export default Vehiculos;
