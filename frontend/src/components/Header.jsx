
import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import {
  Menu, X, ChevronDown, Home, Building2,
  Target, CarFront, Handshake, Images,
  MessageSquareQuote, Phone, Share2,
  ShieldCheck, Settings, Users, Car
} from "lucide-react";

function Header() {
  const [mostrarAdmin, setMostrarAdmin] = useState(false);
  const [mostrarMenu, setMostrarMenu] = useState(false);

  const enlaces = [
    { nombre: "Inicio", ruta: "/", icono: Home },
    { nombre: "Sobre Nosotros", ruta: "/sobre-nosotros", icono: Building2 },
    { nombre: "Misión y Visión", ruta: "/mision-vision", icono: Target },
    { nombre: "Servicios y Productos", ruta: "/servicios-productos", icono: CarFront },
    { nombre: "Clientes y Aliados", ruta: "/clientes-aliados", icono: Handshake },
    { nombre: "Galería", ruta: "/galeria", icono: Images },
    { nombre: "Testimonios", ruta: "/testimonios", icono: MessageSquareQuote },
    { nombre: "Contacto", ruta: "/contacto", icono: Phone },
    { nombre: "Redes Sociales", ruta: "/redes-sociales", icono: Share2 },
    { nombre: "Aviso de Privacidad", ruta: "/aviso-privacidad", icono: ShieldCheck }
  ];

  const cerrarMenu = () => {
    setMostrarMenu(false);
    setMostrarAdmin(false);
  };

  return (
    <header className="header">

      {/* BARRA SUPERIOR */}
      <div className="ford-topbar">
        <Link to="/" className="ford-brand" onClick={cerrarMenu}>
          <span className="ford-logo">FORD</span>
          <span className="ford-subtitle">
            AGENCIA AUTOMOTRIZ
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMostrarMenu(!mostrarMenu)}
          aria-label="Abrir menú"
          aria-expanded={mostrarMenu}
        >
          {mostrarMenu ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* NAVEGACIÓN */}
      <nav className={`menu ${mostrarMenu ? "menu-abierto" : ""}`}>

        <div className="menu-enlaces">

          {enlaces.map(({ nombre, ruta, icono: Icono }) => (
            <NavLink
              key={ruta}
              to={ruta}
              end={ruta === "/"}
              className={({ isActive }) =>
                `menu-link ${isActive ? "activo" : ""}`
              }
              onClick={cerrarMenu}
            >
              <Icono size={17} />
              <span>{nombre}</span>
            </NavLink>
          ))}

          {/* ADMINISTRACIÓN */}
          <div className="dropdown">

            <button
              type="button"
              className={`dropdown-titulo ${
                mostrarAdmin ? "admin-activo" : ""
              }`}
              onClick={() => setMostrarAdmin(!mostrarAdmin)}
              aria-expanded={mostrarAdmin}
            >
              <Settings size={17} />
              <span>Administración</span>
              <ChevronDown
                size={16}
                className={mostrarAdmin ? "flecha-girada" : ""}
              />
            </button>

            {mostrarAdmin && (
              <div className="dropdown-menu">

                <NavLink
                  to="/administracion/compradores"
                  onClick={cerrarMenu}
                >
                  <Users size={17} />
                  Compradores
                </NavLink>

                <NavLink
                  to="/administracion/vehiculos"
                  onClick={cerrarMenu}
                >
                  <Car size={17} />
                  Vehículos
                </NavLink>

              </div>
            )}

          </div>

        </div>

      </nav>

    </header>
  );
}

export default Header;
