
const opiniones = [
  {
    nombre: 'Cliente 1',
    comentario: 'Mi experiencia con Ford ha sido excelente. Mi vehículo ofrece potencia, comodidad y gran rendimiento.'
  },
  {
    nombre: 'Cliente 2',
    comentario: 'Me encanta la tecnología y seguridad que ofrece Ford. Es una marca que recomiendo.'
  },
  {
    nombre: 'Cliente 3',
    comentario: 'Los vehículos Ford tienen diseños increíbles y son ideales para viajar con toda la familia.'
  }
];

export default function Testimonios() {
  return (
    <section
      id="testimonios"
      className="py-20 px-6 bg-[#F2F4F7]"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#003478] mb-12">
          Lo que dicen nuestros clientes
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {opiniones.map((opinion) => (
            <div
              key={opinion.nombre}
              className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-[#003478] hover:shadow-xl transition"
            >

              <p className="text-[#0057B8] text-4xl font-bold">
                “
              </p>

              <p className="leading-7 text-[#424B57]">
                {opinion.comentario}
              </p>

              <h3 className="mt-5 font-bold text-[#003478]">
                {opinion.nombre}
              </h3>

              <p className="text-sm text-[#687386] mt-1">
                Cliente Ford
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
