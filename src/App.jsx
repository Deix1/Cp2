import { useState } from "react";
import FormularioContacto from "./components/FormularioContacto";
import ListaContactos from "./components/ListaContactos";
import "./App.css";

function App() {
  const [contactos, setContactos] = useState([]);
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    telefono: "",
  });

  const [errores, setErrores] = useState({});
  const [idEditando, setIdEditando] = useState(null);
  const [idEliminar, setIdEliminar] = useState(null);

 
  const manejarCambio = (evento) => {
    const nombreCampo = evento.target.name;
    const valorCampo = evento.target.value;

    setFormulario({
      ...formulario,
      [nombreCampo]: valorCampo,
    });

    setErrores({
      ...errores,
      [nombreCampo]: "",
    });
  };


  const validarFormulario = () => {
    const nuevosErrores = {};

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telefonoValido = /^[0-9]+$/;

    if (formulario.nombre.trim() === "") {
      nuevosErrores.nombre = "Ingrese el nombre del contacto.";
    } else if (!/^[a-zA-Z\s]+$/.test(formulario.nombre)) {
      nuevosErrores.nombre = "El nombre solo debe contener letras.";
    } else if (formulario.nombre.trim().length < 3) {
      nuevosErrores.nombre = "El nombre debe tener al menos 3 caracteres.";
    } else if (formulario.nombre.trim().length > 50) {
      nuevosErrores.nombre = "El nombre no puede exceder los 50 caracteres.";
    }

    if (formulario.correo.trim() === "") {
      nuevosErrores.correo = "Ingrese el correo electrónico.";
    } else if (!correoValido.test(formulario.correo)) {
      nuevosErrores.correo = "Ingrese un correo válido.";
    }

    if (formulario.telefono.trim() === "") {
      nuevosErrores.telefono = "Ingrese el número telefónico.";
    } else if (!telefonoValido.test(formulario.telefono)) {
      nuevosErrores.telefono = "El teléfono solo debe contener números.";
    } else if (formulario.telefono.trim().length >= 2 && !/^09/.test(formulario.telefono)) {
      nuevosErrores.telefono = "El teléfono debe empezar con 09.";
    } else if (formulario.telefono.trim().length > 0 && formulario.telefono.trim().length !== 10) {
      nuevosErrores.telefono = "El teléfono debe tener 10 dígitos.";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  };

  
  const limpiarFormulario = () => {
    setFormulario({
      id: null,
      nombre: "",
      correo: "",
      telefono: "",
    });

    setErrores({});
    setIdEditando(null);
  };

  
  const guardarContacto = (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    const datosContacto = {
      nombre: formulario.nombre.trim(),
      correo: formulario.correo.trim(),
      telefono: formulario.telefono.trim(),
    };

    if (idEditando === null) {
      const nuevoContacto = {
        id: Date.now(),
        ...datosContacto,
      };

      setContactos((contactosPrevios) => [...contactosPrevios, nuevoContacto]);
    } else {
      const contactosActualizados = contactos.map((contacto) => {
        if (contacto.id === idEditando) {
          return {
            id: contacto.id,
            ...datosContacto,
          };
        }

        return contacto;
      });

      setContactos(contactosActualizados);
    }

    limpiarFormulario();
  };

 
  const editarContacto = (contacto) => {
    setFormulario({
      nombre: contacto.nombre,
      correo: contacto.correo,
      telefono: contacto.telefono,
    });

    setIdEditando(contacto.id);
    setErrores({});

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  
  const eliminarContacto = (id) => {
    setIdEliminar(id);
  };

  const confirmarEliminacion = () => {
    const contactosActualizados = contactos.filter(
      (contacto) => contacto.id !== idEliminar
    );

    setContactos(contactosActualizados);

    if (idEditando === idEliminar) {
      limpiarFormulario();
    }

    setIdEliminar(null);
  };

  const cancelarEliminacion = () => {
    setIdEliminar(null);
  };

  const contactoAEliminar = contactos.find((contacto) => contacto.id === idEliminar);

  const contactosFiltrados = contactos.filter((contacto) => {
    return contacto.nombre
      .toUpperCase()
      .includes(textoBusqueda.toUpperCase().trim());
  });

   return (
  <main className="contenedor">
    <h1>📅Agenda de contactos</h1>

    <FormularioContacto
      formulario={formulario}
      errores={errores}
      idEditando={idEditando}
      manejarCambio={manejarCambio}
      guardarContacto={guardarContacto}
      limpiarFormulario={limpiarFormulario}
    />

    <section className="seccion-contactos">
      <div className="encabezado-contactos">
        <h2>Contactos registrados</h2>
        <div className="buscador">
          <label htmlFor="buscar">Buscar contacto</label>

          <input
            id="buscar"
            type="text"
            placeholder="Escriba un nombre..."
            value={textoBusqueda}
            onChange={(evento) =>
              setTextoBusqueda(evento.target.value)
            }
          />
        </div>
      </div>

      {contactoAEliminar && (
        <div className="confirmacion-eliminacion">
          <p>
            ¿Desea eliminar a <strong>{contactoAEliminar.nombre}</strong>?
          </p>

          <div className="botones-confirmacion">
            <button
              type="button"
              className="boton-guardar"
              onClick={confirmarEliminacion}
            >
              Sí, eliminar
            </button>

            <button
              type="button"
              className="boton-cancelar"
              onClick={cancelarEliminacion}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <ListaContactos
        contactos={contactosFiltrados}
        editarContacto={editarContacto}
        eliminarContacto={eliminarContacto}
      />
    </section>
  </main>
);
}

export default App;
