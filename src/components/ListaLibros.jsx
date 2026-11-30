import TarjetaLibro from './TarjetaLibro'

function ListaLibros({ libros, ocupado, onVerDetalle, onCambiarEstado, onEliminar }) {
  if (libros.length === 0) {
    return <p className="lista-vacia">No hay libros que coincidan con el filtro.</p>
  }

  return (
    <div className="lista-libros">
      {libros.map((libro) => (
        <TarjetaLibro
          key={libro.id}
          libro={libro}
          ocupado={ocupado}
          onVerDetalle={onVerDetalle}
          onCambiarEstado={onCambiarEstado}
          onEliminar={onEliminar}
        />
      ))}
    </div>
  )
}

export default ListaLibros