
import React, { useState } from "react";

function Contacto() {

  const [formulario, setFormulario] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: ""
  });

  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState(false);
  const [error, setError] = useState("");

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const enviarFormulario = async (e) => {
    e.preventDefault();

    setEnviando(true);
    setExito(false);
    setError("");

    try {
      const respuesta = await fetch(
        "https://formspree.io/f/mrpbqbdb",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(formulario)
        }
      );

      if (!respuesta.ok) {
        throw new Error("No se pudo enviar el mensaje.");
      }

      setFormulario({
        nombre: "",
        email: "",
        asunto: "",
        mensaje: ""
      });

      setExito(true);

    } catch (err) {
      setError("No se pudo enviar el mensaje. Inténtalo nuevamente.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="contacto-bella">

      {/* PORTADA */}
      <section className="contacto-portada">
        <span className="contacto-etiqueta">
          BELLA ESSENCE · PERFUMES
        </span>

        <h1>Contáctanos</h1>

        <div className="contacto-linea"></div>

        <p>
          Estamos aquí para escucharte. Escríbenos y descubre
          una experiencia llena de elegancia y esencia.
        </p>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="contacto-intro">
        <span>ESTAMOS PARA TI</span>
        <h2>Nos encantará saber de ti</h2>

        <p>
          En Bella Essence queremos ofrecerte una atención especial.
          Si tienes dudas sobre nuestros perfumes, necesitas información
          o deseas enviarnos algún comentario, estaremos encantados
          de recibir tu mensaje.
        </p>
      </section>

      {/* FORMULARIO E INFORMACIÓN */}
      <section className="contacto-contenedor">

        <div className="contacto-formulario">
          <span className="contacto-form-etiqueta">
            ESCRÍBENOS
          </span>

          <h2>Envíanos un mensaje</h2>

          <p className="contacto-texto">
            Completa el formulario y nos pondremos en contacto contigo.
          </p>

          <form onSubmit={enviarFormulario}>

            <label htmlFor="nombre">Nombre completo</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Escribe tu nombre"
              value={formulario.nombre}
              onChange={manejarCambio}
              required
            />

            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email"
              id="correo"
              name="email"
              placeholder="tucorreo@ejemplo.com"
              value={formulario.email}
              onChange={manejarCambio}
              required
            />

            <label htmlFor="asunto">Asunto</label>
            <input
              type="text"
              id="asunto"
              name="asunto"
              placeholder="Motivo de tu mensaje"
              value={formulario.asunto}
              onChange={manejarCambio}
              required
            />

            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="5"
              placeholder="Escribe aquí tu mensaje..."
              value={formulario.mensaje}
              onChange={manejarCambio}
              required
            ></textarea>

            {exito && (
              <div
                style={{
                  background: "#e8f7ed",
                  color: "#267342",
                  padding: "15px",
                  borderRadius: "10px",
                  textAlign: "center",
                  fontWeight: "bold",
                  margin: "15px 0"
                }}
              >
                ✓ ¡Mensaje enviado con éxito!
              </div>
            )}

            {error && (
              <div
                style={{
                  background: "#fff0f0",
                  color: "#b42318",
                  padding: "15px",
                  borderRadius: "10px",
                  textAlign: "center",
                  margin: "15px 0"
                }}
              >
                {error}
              </div>
            )}

            <button type="submit" disabled={enviando}>
              {enviando ? "ENVIANDO..." : "ENVIAR MENSAJE"}
            </button>

          </form>
        </div>

        {/* INFORMACIÓN */}
        <aside className="contacto-informacion">
          <span className="contacto-info-etiqueta">
            BELLA ESSENCE
          </span>

          <h2>Una experiencia especial comienza aquí</h2>

          <p>
            Queremos ayudarte a encontrar esa fragancia que
            represente tu personalidad y estilo.
          </p>

          <div className="contacto-dato">
            <h3>Atención personalizada</h3>
            <p>
              Envíanos tus preguntas y comentarios mediante
              nuestro formulario.
            </p>
          </div>

          <div className="contacto-dato">
            <h3>Ubicación de referencia</h3>
            <p>
              Palacio de Bellas Artes, Ciudad de México.
            </p>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Palacio+de+Bellas+Artes+Ciudad+de+Mexico"
            target="_blank"
            rel="noopener noreferrer"
            className="contacto-mapa-enlace"
          >
            VER EN GOOGLE MAPS →
          </a>
        </aside>

      </section>

      {/* GOOGLE MAPS */}
      <section className="contacto-mapa-seccion">

        <span>ENCUÉNTRANOS</span>

        <h2>Explora nuestra ubicación</h2>

        <p>
          Consulta el mapa interactivo y conoce esta ubicación
          de referencia en Ciudad de México.
        </p>

        <div className="contacto-mapa">
          <iframe
            title="Google Maps - Palacio de Bellas Artes"
            src="https://www.google.com/maps?q=Palacio%20de%20Bellas%20Artes%2C%20Ciudad%20de%20M%C3%A9xico&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </section>

      {/* CIERRE */}
      <section className="contacto-cierre">
        <h2>Gracias por visitar Bella Essence</h2>

        <p>
          Tu confianza es nuestra inspiración.
          Estamos felices de formar parte de tu experiencia.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="contacto-footer">
        <h3>BELLA ESSENCE</h3>
        <p>PERFUMES · ELEGANCIA · ESENCIA</p>

        <small>
          © {new Date().getFullYear()} Bella Essence.
          Todos los derechos reservados.
        </small>
      </footer>

    </main>
  );
}

export default Contacto;

