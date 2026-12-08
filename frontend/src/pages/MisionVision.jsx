
export default function MisionVision() {
  return (
    <section
      id="mision"
      className="py-20 px-6 bg-[#F2F4F7]"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#003478] mb-12">
          Nuestra misión y visión
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-[#003478]">
            <h3 className="text-2xl font-bold text-[#003478] mb-5">
              Misión
            </h3>

            <p className="leading-8 text-[#424B57]">
              Ofrecer vehículos de alta calidad, seguros,
              innovadores y confiables, brindando soluciones
              de movilidad que satisfagan las necesidades
              de nuestros clientes y mejoren su experiencia
              al conducir.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-[#0057B8]">
            <h3 className="text-2xl font-bold text-[#003478] mb-5">
              Visión
            </h3>

            <p className="leading-8 text-[#424B57]">
              Ser una marca automotriz líder y reconocida
              mundialmente por su innovación, tecnología,
              sostenibilidad y excelencia, creando vehículos
              que transformen la manera en que las personas
              se conectan con el camino.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
