import axios from "axios"

// La URL base viene de la variable de entorno VITE_API_URL (archivo .env),
// nunca se escribe directamente en el codigo.
const cliente = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// Convierte el error de axios en un mensaje legible
function crearError(err) {
  if (!err.response) {
    return new Error("No se pudo conectar con el servidor. ¿Está encendido el backend?")
  }
  const { status, data } = err.response
  if (data?.detail) return new Error(data.detail)
  if (status === 400 && data && typeof data === "object") {
    const mensajes = Object.entries(data).map(
      ([campo, textos]) => campo + ": " + [].concat(textos).join(" ")
    )
    return new Error(mensajes.join(" | "))
  }
  return new Error("El servidor respondió con el error " + status)
}

async function pedir(config) {
  try {
    const respuesta = await cliente.request(config)
    return respuesta.data
  } catch (err) {
    throw crearError(err)
  }
}

export function fetchApi(recurso) {
  return pedir({ method: "get", url: "/" + recurso + "/" })
}

export function crearRecurso(recurso, datos) {
  return pedir({ method: "post", url: "/" + recurso + "/", data: datos })
}

export function actualizarRecurso(recurso, id, datos) {
  return pedir({ method: "put", url: "/" + recurso + "/" + id + "/", data: datos })
}

export function eliminarRecurso(recurso, id) {
  return pedir({ method: "delete", url: "/" + recurso + "/" + id + "/" })
}