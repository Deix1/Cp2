function Contacto({
  contacto,
  editarContacto,
  eliminarContacto,
}) {
  return (
    <article className="tarjeta-contacto">
      <div className="informacion-contacto">
        <h3>{contacto.nombre}</h3>

        <p>
          <strong>Correo:</strong> {contacto.correo}
        </p>

        <p>
          <strong>Teléfono:</strong> {contacto.telefono}
        </p>
      </div>

      <div className="botones-contacto">
        <button
          type="button"
          className="boton-editar"
          onClick={() => editarContacto(contacto)}
        >
          Editar
        </button>

        <button
          type="button"
          className="boton-eliminar"
          onClick={() => eliminarContacto(contacto.id)}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}

export default Contacto;