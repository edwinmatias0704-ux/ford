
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

        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#003478] mb-4">
          Galería Ford
        </h2>

        <p className="text-center text-[#424B57] mb-12">
          Descubre el diseño, potencia y elegancia de nuestros vehículos.
        </p>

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
      </div>
    </section>
  );
}
