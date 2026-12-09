
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";

import Inicio from "./pages/Inicio";
import SobreNosotros from "./pages/SobreNosotros";
import MisionVision from "./pages/MisionVision";
import ServiciosProductos from "./pages/Servicios";
import ClientesAliados from "./pages/Clientes";
import Galeria from "./pages/Galeria";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/Contacto";
import RedesSociales from "./pages/RedesSociales";
import AvisoPrivacidad from "./pages/AvisoPrivacidad";

// Páginas de administración
import Compradores from "./pages/compradores";
import Vehiculos from "./pages/vehiculos";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Header />

        <main>
          <Routes>

            <Route path="/" element={<Inicio />} />
            <Route path="/sobre-nosotros" element={<SobreNosotros />} />
            <Route path="/mision-vision" element={<MisionVision />} />
            <Route path="/servicios-productos" element={<ServiciosProductos />} />
            <Route path="/clientes-aliados" element={<ClientesAliados />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/testimonios" element={<Testimonios />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/redes-sociales" element={<RedesSociales />} />
            <Route path="/aviso-privacidad" element={<AvisoPrivacidad />} />

            {/* Administración */}
            <Route
              path="/administracion/compradores"
              element={<Compradores />}
            />

            <Route
              path="/administracion/vehiculos"
              element={<Vehiculos />}
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
