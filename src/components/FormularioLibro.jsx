import { useState } from 'react'
import { useForm } from '../hooks/useForm'
import { useFetch } from '../hooks/useFetch'
import { fetchApi } from '../services/api'

const INICIAL = { titulo: '', autor: '', isbn: '', anio_publicacion: '', paginas: '' }

function FormularioLibro({ onAgregarLibro }) {
  const { valores, handleChange, reset } = useForm(INICIAL)
  const { data: autores } = useFetch(fetchApi, 'autores')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function manejarEnvio(e) {
    e.preventDefault()
    if (enviando) return

    if (valores.titulo.trim() === '' || valores.autor === '') {
      setError('Título y autor son obligatorios.')
      return
    }

    setEnviando(true)
    setError('')
    try {
      await onAgregarLibro({
        titulo: valores.titulo.trim(),
        autor: Number(valores.autor),
        isbn: valores.isbn.trim(),
        anio_publicacion: valores.anio_publicacion === '' ? null : Number(valores.anio_publicacion),
        paginas: valores.paginas === '' ? null : Number(valores.paginas),
        estado: 'pendiente',
      })
      reset()
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario-libro" onSubmit={manejarEnvio}>
      <h3>Agregar libro</h3>

      <label>
        Título
        <input type="text" name="titulo" value={valores.titulo} onChange={handleChange} />
      </label>

      <label>
        Autor
        <select name="autor" value={valores.autor} onChange={handleChange}>
          <option value="">Selecciona un autor</option>
          {autores.map((a) => (
            <option key={a.id} value={a.id}>{a.nombre}</option>
          ))}
        </select>
      </label>

      <label>
        ISBN (opcional)
        <input type="text" name="isbn" value={valores.isbn} onChange={handleChange} />
      </label>

      <label>
        Año de publicación (opcional)
        <input type="number" name="anio_publicacion" value={valores.anio_publicacion} onChange={handleChange} />
      </label>

      <label>
        Páginas (opcional)
        <input type="number" name="paginas" value={valores.paginas} onChange={handleChange} />
      </label>

      {error && <p className="formulario-error">{error}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Agregar'}
      </button>
    </form>
  )
}

export default FormularioLibro