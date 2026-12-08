
import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [mostrarAdmin, setMostrarAdmin] = useState(false);

  return (
    <header className="header">

      <Link to="/" className="logo">
        <div className="logo-icon">BE</div>

        <div className="logo-texto">
          <h1>
            Bella <span>Essence</span>
          </h1>
          <small>PERFUMES & BEAUTY</small>
        </div>
      </Link>

      <nav className="menu">

        <Link to="/">Inicio</Link>
        <Link to="/sobre-nosotros">Sobre Nosotros</Link>
        <Link to="/mision-vision">Misión y Visión</Link>
        <Link to="/servicios-productos">Servicios y Productos</Link>
        <Link to="/clientes-aliados">Clientes y Aliados</Link>
        <Link to="/galeria">Galería</Link>
        <Link to="/testimonios">Testimonios</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/redes-sociales">Redes Sociales</Link>
        <Link to="/aviso-privacidad">Aviso de Privacidad</Link>

        <div className="dropdown">

          <button
            type="button"
            className="dropdown-titulo"
            onClick={() => setMostrarAdmin(!mostrarAdmin)}
          >
            Administración
            <span>{mostrarAdmin ? " ▲" : " ▼"}</span>
          </button>

          {mostrarAdmin && (
            <div className="dropdown-menu">

              <Link
                to="/administracion/clientes"
                onClick={() => setMostrarAdmin(false)}
              >
                Cliente
              </Link>

              <Link
                to="/administracion/productos"
                onClick={() => setMostrarAdmin(false)}
              >
                Producto
              </Link>

            </div>
          )}

        </div>

      </nav>

      <Link to="/" className="favorito">
        ♡
      </Link>

    </header>
  );
}

export default Header;