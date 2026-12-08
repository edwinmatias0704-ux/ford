
export function Footer() {
  return (
    <footer className="bg-[#003478] text-white py-10 px-6">

      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-3xl font-bold mb-3 tracking-wider">
          FORD
        </h2>

        <p className="text-sm text-[#DCE6F2]">
          Innovación, potencia y tecnología en cada camino.
        </p>

        <div className="flex justify-center flex-wrap gap-6 my-6 text-sm">

          <a href="#inicio" className="hover:text-[#74B9FF] transition">
            Inicio
          </a>

          <a href="#nosotros" className="hover:text-[#74B9FF] transition">
            Nosotros
          </a>

          <a href="#servicios" className="hover:text-[#74B9FF] transition">
            Vehículos
          </a>

          <a href="#clientes" className="hover:text-[#74B9FF] transition">
            Clientes
          </a>

          <a href="#galeria" className="hover:text-[#74B9FF] transition">
            Galería
          </a>

          <a href="#contacto" className="hover:text-[#74B9FF] transition">
            Contacto
          </a>

          <a href="#privacidad" className="hover:text-[#74B9FF] transition">
            Privacidad
          </a>

        </div>

        <hr className="border-[#52749D] my-6" />

        <p className="text-xs text-[#DCE6F2]">
          © 2026 Ford. Todos los derechos reservados.
        </p>

        <p className="text-xs text-[#DCE6F2] mt-3">
          Diseñado para ofrecer una experiencia automotriz moderna.
        </p>

      </div>
    </footer>
  );
}
