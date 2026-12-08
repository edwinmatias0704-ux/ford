
const servicios = [
  {
    nombre: 'Automóviles Ford',
    imagen: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900',
    descripcion: 'Descubre automóviles con diseño moderno, tecnología avanzada y comodidad para cada viaje.'
  },
  {
    nombre: 'Camionetas Ford',
    imagen: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900',
    descripcion: 'Conoce camionetas potentes, resistentes y preparadas para cualquier desafío.'
  },
  {
    nombre: 'SUVs Ford',
    imagen: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900',
    descripcion: 'Disfruta de espacio, seguridad y tecnología para vivir nuevas aventuras.'
  }
];

export default function Servicios() {
  return (
    <section
      id="servicios"
      className="py-20 px-6 bg-[#F2F4F7]"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#003478] mb-4">
          Nuestros vehículos
        </h2>

        <p className="text-center mb-12 text-[#424B57]">
          Descubre la potencia, innovación y tecnología de Ford.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

          {servicios.map((servicio) => (
            <article
              key={servicio.nombre}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
            >

              <img
                src={servicio.imagen}
                alt={servicio.nombre}
                className="w-full h-64 object-cover"
              />

              <div className="p-6 border-t-4 border-[#003478]">

                <h3 className="text-xl font-bold text-[#003478]">
                  {servicio.nombre}
                </h3>

                <p className="mt-3 text-[#424B57] leading-7">
                  {servicio.descripcion}
                </p>

              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
