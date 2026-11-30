import { useState } from 'react'
import { fetchApi, crearRecurso, actualizarRecurso, eliminarRecurso } from './services/api'
import { useFetch } from './hooks/useFetch'
import { filtrarLibros } from './utils/libros'
import ListaLibros from './components/ListaLibros'
import FiltroLibros from './components/FiltroLibros'
import FormularioLibro from './components/FormularioLibro'
import DetalleLibro from './components/DetalleLibro'
import AutorList from './components/AutorList'
import './App.css'

function App() {
  const {
    data: libros,
    setData: setLibros,
    loading: cargando,
    error,
    recargar,
  } = useFetch(fetchApi, 'libros')

  const [filtroEstado, setFiltroEstado] = useState('todos')
  const [textoBusqueda, setTextoBusqueda] = useState('')
  const [idSeleccionado, setIdSeleccionado] = useState(null)
  const [errorAccion, setErrorAccion] = useState('')
  const [ocupado, setOcupado] = useState(false)

  // Cambia leído/pendiente. Envía la versión que tiene el usuario: si otra
  // persona ya modificó el libro, la API responde 409.
  async function manejarCambioEstado(libro) {
    if (ocupado) return
    setOcupado(true)
    setErrorAccion('')
    const nuevoEstado = libro.estado === 'leido' ? 'pendiente' : 'leido'
    try {
      const actualizado = await actualizarRecurso('libros', libro.id, {
        titulo: libro.titulo,
        autor: libro.autor,
        isbn: libro.isbn,
        anio_publicacion: libro.anio_publicacion,
        paginas: libro.paginas,
        estado: nuevoEstado,
        calificacion: nuevoEstado === 'leido' ? libro.calificacion : null,
        version: libro.version,
      })
      setLibros((prev) => prev.map((l) => (l.id === actualizado.id ? actualizado : l)))
    } catch (err) {
      setErrorAccion(err.message)
    } finally {
      setOcupado(false)
    }
  }

  // Lanza el error para que el formulario lo muestre.
  async function manejarAgregarLibro(datos) {
    const nuevo = await crearRecurso('libros', datos)
    setLibros((prev) => [nuevo, ...prev])
  }

  async function manejarEliminar(libro) {
    if (ocupado) return
    if (!window.confirm('¿Eliminar "' + libro.titulo + '"?')) return
    setOcupado(true)
    setErrorAccion('')
    try {
      await eliminarRecurso('libros', libro.id)
      setLibros((prev) => prev.filter((l) => l.id !== libro.id))
      if (idSeleccionado === libro.id) setIdSeleccionado(null)
    } catch (err) {
      setErrorAccion(err.message)
    } finally {
      setOcupado(false)
    }
  }

  const librosFiltrados = filtrarLibros(libros, textoBusqueda).filter((libro) => {
    return (
      filtroEstado === 'todos' ||
      (filtroEstado === 'leidos' && libro.estado === 'leido') ||
      (filtroEstado === 'pendientes' && libro.estado !== 'leido')
    )
  })

  const libroSeleccionado = libros.find((libro) => libro.id === idSeleccionado)

  return (
    <div className="app">
      <h1>Biblioteca Personal de Libros</h1>
      <p>Proyecto integrador — Herramientas Avanzadas para el Desarrollo de Aplicaciones (102HAD1)</p>

      {cargando && <p className="estado-carga">Cargando libros...</p>}
      {error && (
        <p className="estado-error">
          Ocurrió un error: {error} <button onClick={recargar}>Reintentar</button>
        </p>
      )}
      {errorAccion && (
        <p className="estado-error">
          {errorAccion} <button onClick={() => { setErrorAccion(''); recargar() }}>Recargar lista</button>
        </p>
      )}

      {!cargando && !error && (
        <>
          <FiltroLibros
            filtroEstado={filtroEstado}
            onCambiarEstado={setFiltroEstado}
            textoBusqueda={textoBusqueda}
            onCambiarBusqueda={setTextoBusqueda}
          />

          <ListaLibros
            libros={librosFiltrados}
            ocupado={ocupado}
            onVerDetalle={setIdSeleccionado}
            onCambiarEstado={manejarCambioEstado}
            onEliminar={manejarEliminar}
          />

          <FormularioLibro onAgregarLibro={manejarAgregarLibro} />

          <DetalleLibro
            libro={libroSeleccionado}
            onCerrar={() => setIdSeleccionado(null)}
          />

          <AutorList />
        </>
      )}
    </div>
  )
}

export default App