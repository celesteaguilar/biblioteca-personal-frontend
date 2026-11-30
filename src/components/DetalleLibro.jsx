const ETIQUETAS = { pendiente: 'Pendiente', leyendo: 'Leyendo', leido: 'Leído' }

function DetalleLibro({ libro, onCerrar }) {
  if (!libro) return null

  return (
    <div className="detalle-libro">
      <button className="detalle-libro-cerrar" onClick={onCerrar}>Cerrar</button>
      <h2>{libro.titulo}</h2>
      <p><strong>Autor:</strong> {libro.autor_nombre}</p>
      <p><strong>Estado:</strong> {ETIQUETAS[libro.estado]}</p>
      {libro.isbn && <p><strong>ISBN:</strong> {libro.isbn}</p>}
      {libro.anio_publicacion && <p><strong>Año:</strong> {libro.anio_publicacion}</p>}
      {libro.paginas && <p><strong>Páginas:</strong> {libro.paginas}</p>}
      {libro.calificacion && <p><strong>Calificación:</strong> {libro.calificacion}/5</p>}
    </div>
  )
}

export default DetalleLibro