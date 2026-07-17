function FormularioContacto({
  formulario,
  errores,
  idEditando,
  manejarCambio,
  guardarContacto,
  limpiarFormulario,
}) {
  return (
    <section className="seccion-formulario">
      <h2>
        {idEditando === null
          ? "Registrar contacto"
          : "Editar contacto"}
      </h2>

      <form onSubmit={guardarContacto}>
        <div className="grupo-campo">
          <label htmlFor="nombre">Nombre completo</label>

          <input
            id="nombre"
            name="nombre"
            type="text"
            placeholder="Ejemplo: Juan Pérez"
            value={formulario.nombre}
            onChange={manejarCambio}
          />

          {errores.nombre && (
            <p className="mensaje-error">{errores.nombre}</p>
          )}
        </div>

        <div className="grupo-campo">
          <label htmlFor="correo">Correo electrónico</label>

          <input
            id="correo"
            name="correo"
            type="text"
            placeholder="Ejemplo: juan@gmail.com"
            value={formulario.correo}
            onChange={manejarCambio}
          />

          {errores.correo && (
            <p className="mensaje-error">{errores.correo}</p>
          )}
        </div>

        <div className="grupo-campo">
          <label htmlFor="telefono">Número telefónico</label>

          <input
            id="telefono"
            name="telefono"
            type="text"
            inputMode="numeric"
            placeholder="Ejemplo: 0999999999"
            value={formulario.telefono}
            onChange={manejarCambio}
          />

          {errores.telefono && (
            <p className="mensaje-error">{errores.telefono}</p>
          )}
        </div>

        <div className="botones-formulario">
          <button type="submit" className="boton-guardar">
            {idEditando === null ? "Guardar" : "Actualizar"}
          </button>

          {idEditando !== null && (
            <button
              type="button"
              className="boton-cancelar"
              onClick={limpiarFormulario}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default FormularioContacto;