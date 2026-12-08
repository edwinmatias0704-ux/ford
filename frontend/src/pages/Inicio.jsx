
export default function Inicio() {
  return (
    <section
      id="inicio"
      className="min-h-[800px] flex items-center bg-[#080808] px-6"
    >
      <div className="max-w-7xl mx-auto py-16 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <p className="uppercase tracking-[4px] text-[#087cff] mb-4 font-bold">
            Ford • Calidad • Innovación
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Vive la emoción de conducir un Ford
          </h2>

          <p className="mt-6 text-[#cccccc] leading-7">
            Descubre la potencia, tecnología y diseño de los
            vehículos Ford. Encuentra el automóvil ideal para
            acompañarte en cada aventura y disfrutar el camino
            con seguridad y comodidad.
          </p>

          <a
            href="#servicios"
            className="inline-block mt-8 bg-[#003478] text-white px-8 py-3 rounded-full hover:bg-[#087cff] transition shadow-lg"
          >
            Conoce nuestros modelos
          </a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400"
          alt="Automóvil deportivo en carretera"
          className="w-full h-[600px] object-cover rounded-2xl shadow-[0_0_30px_#00347855]"
        />

      </div>
    </section>
  );
}
