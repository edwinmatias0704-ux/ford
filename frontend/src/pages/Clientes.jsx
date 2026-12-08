
export default function Clientes() {
  return (
    <section
      id="clientes"
      className="py-20 px-6 bg-[#F2F4F7]"
    >
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-3xl md:text-4xl font-bold text-[#003478] mb-6">
          Nuestros clientes
        </h2>

        <p className="max-w-3xl mx-auto leading-8 text-[#424B57]">
          En Ford ofrecemos vehículos diseñados para
          satisfacer las necesidades de diferentes
          personas, familias y empresas, brindando
          calidad, innovación, seguridad y confianza
          en cada camino.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {[
            'Clientes particulares',
            'Familias y aventureros',
            'Empresas y negocios'
          ].map((cliente) => (

            <div
              key={cliente}
              className="bg-white rounded-xl p-8 shadow-md border-b-4 border-[#003478] hover:shadow-xl transition"
            >

              <h3 className="text-xl font-semibold text-[#003478]">
                {cliente}
              </h3>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
