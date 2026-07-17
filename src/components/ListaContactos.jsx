import Contacto from "./Contacto";

function ListaContactos({
  contactos,
  editarContacto,
  eliminarContacto,
}) {
  return (
    <>
      {contactos.length === 0 ? (
        <p className="sin-contactos">
          No se encontraron contactos.
        </p>
      ) : (
        <div className="lista-contactos">
          {contactos.map((contacto) => (
            <Contacto
              key={contacto.id}
              contacto={contacto}
              editarContacto={editarContacto}
              eliminarContacto={eliminarContacto}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default ListaContactos;