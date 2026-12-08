
export default function SobreNosotros() {
  return (
    <section
      id="nosotros"
      className="py-20 px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200"
          alt="Automóvil moderno en carretera"
          className="w-full h-96 object-cover rounded-2xl shadow-lg"
        />

        <div>
          <p className="uppercase tracking-[4px] text-[#0057B8] font-bold mb-3">
            Innovación y confianza
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#003478] mb-6">
            Sobre Ford
          </h2>

          <p className="leading-8 text-[#424B57]">
            Ford es una empresa automotriz reconocida
            mundialmente por fabricar vehículos que
            combinan tecnología, potencia, seguridad
            y diseño. Desde sus inicios, ha trabajado
            para transformar la industria automotriz.
          </p>

          <p className="mt-4 leading-8 text-[#424B57]">
            Nos distinguimos por nuestra innovación,
            compromiso con la calidad y desarrollo
            de nuevas tecnologías, ofreciendo vehículos
            que acompañan a las personas en sus
            actividades diarias y grandes aventuras.
          </p>

        </div>

      </div>
    </section>
  );
}
