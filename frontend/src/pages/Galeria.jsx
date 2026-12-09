

const fotografias = [
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900',
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900',
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900',
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900',
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900',
  'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900'
];

export default function Galeria() {
  return (
    <section
      id="galeria"
      className="py-20 px-6 bg-[#F2F4F7]"
    >
      <div className="max-w-7xl mx-auto">

        {/* TITULO */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#003478] mb-4">
          Galería Ford
        </h2>

        <p className="text-center text-[#424B57] mb-12">
          Descubre el diseño, potencia y elegancia de nuestros vehículos.
        </p>

        {/* FOTOGRAFIAS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

          {fotografias.map((foto, index) => (
            <img
              key={foto}
              src={foto}
              alt={`Vehículo Ford ${index + 1}`}
              className="w-full h-72 object-cover rounded-xl shadow-md hover:scale-105 transition duration-300"
            />
          ))}

        </div>

        {/* VIDEO FORD */}
        <div className="mt-20">

          <h3 className="text-2xl md:text-3xl font-bold text-center text-[#003478] mb-4">
            Vive la experiencia Ford
          </h3>

          <p className="text-center text-[#424B57] mb-8">
            Descubre la potencia, tecnología y diseño de Ford.
          </p>

          {/* REPRODUCTOR DE YOUTUBE SHORTS */}
          <div className="flex justify-center">

            <div className="w-full max-w-[360px] overflow-hidden rounded-2xl shadow-xl bg-black">

              <div className="aspect-[9/16]">

                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/BJVJPr8iONE"
                  title="Video promocional Ford"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
