const ETIQUETAS = { pendiente: 'Pendiente', leyendo: 'Leyendo', leido: 'Leído' }

function TarjetaLibro({ libro, ocupado, onVerDetalle, onCambiarEstado, onEliminar }) {
  return (
    <div className="tarjeta-libro">
      <h3 onClick={() => onVerDetalle(libro.id)} className="tarjeta-libro-titulo">
        {libro.titulo}
      </h3>
      <p className="tarjeta-libro-autor">{libro.autor_nombre}</p>
      <label className="tarjeta-libro-estado">
        <input
          type="checkbox"
          checked={libro.estado === 'leido'}
          disabled={ocupado}
          onChange={() => onCambiarEstado(libro)}
        />
        {ETIQUETAS[libro.estado]}
      </label>
      <button disabled={ocupado} onClick={() => onEliminar(libro)}>
        Eliminar
      </button>
    </div>
  )
}

export default TarjetaLibro