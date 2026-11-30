# Biblioteca Personal - Frontend (React + Vite)

Aplicación web Full-Stack desarrollada para la asignatura **Herramientas Avanzadas para el Desarrollo de Aplicaciones**.

## Repositorio relacionado

Este frontend consume la API REST desarrollada en Django:
[biblioteca-personal-backend](https://github.com/celesteaguilar/biblioteca-personal-backend)

## Integrantes

* María Celeste Hernández Aguilar (#0700923)
* Marcela Saraí Ramírez Caceres (#0700424)

## Instalación y uso

```bash
npm install
cp .env.example .env
npm run dev
```

Abrir `http://localhost:5173` en el navegador. El archivo `.env` define `VITE_API_URL` (por defecto `http://127.0.0.1:8000/api`). Para ver la lista de autores el backend debe estar corriendo (ver el README del backend). La lista de libros todavía usa datos simulados con `fetchMock`.

## Sesión 2 - Estructura Inicial

* Inicialización del proyecto con React y Vite.
* Configuración del directorio base `src/` con carpetas para componentes, servicios, hooks y utilidades.

## Flujo de Trabajo y Convenciones (Sesión 3)

### Ramas

* `main`: Rama principal y estable. Protegida contra pushes directos.
* `feature/<nombre>` o `feat/<nombre>`: Ramas creadas para desarrollar nuevas características o mejoras.
* `fix/<nombre>`: Ramas para corrección de errores.
* `docs/<nombre>`: Ramas para cambios en la documentación.
* `chore/<nombre>`: Ramas para tareas de mantenimiento.

### Convención de Commits

* `feat:` para nuevas funcionalidades.
* `fix:` para corrección de errores.
* `docs:` para cambios o actualización en la documentación (`README.md`).
* `refactor:` para reorganizar código sin cambiar su comportamiento.
* `chore:` para tareas de mantenimiento.

## Sesión 5 - Eventos y Mock de API

* Creación del archivo `services/mock.js` con la función `fetchMock(recurso)`.
* Datos ficticios del dominio (libros) para simular una API mientras no está conectado el backend real.

## Sesión 7 - Interfaz con Estado Local

* Creación de componentes React: `ListaLibros`, `TarjetaLibro`, `FiltroLibros`, `FormularioLibro` y `DetalleLibro`.
* Consumo de `fetchMock` para manejar estado funcional y datos de prueba (en la Sesión 9 este manejo pasó al custom hook `useFetch`).
* Formulario controlado (`FormularioLibro`) para agregar libros nuevos, con validación básica de campos obligatorios.
* Lista con filtrado (`FiltroLibros`): búsqueda por título y filtro por estado de lectura (todos / leídos / pendientes).
* Pantalla de detalle (`DetalleLibro`) al seleccionar un libro de la lista.

## Sesión 9 - Modularización

### Custom hooks (`src/hooks/`)

| Hook | Qué hace | Dónde se usa |
|---|---|---|
| `useFetch(fetchFn, recurso)` | Maneja los tres estados de una petición: cargando, datos y error. Devuelve `data`, `setData`, `loading`, `error` y `recargar`. | `App` y `AutorList` |
| `useForm(valoresIniciales)` | Maneja formularios controlados. Devuelve `valores`, `handleChange`, `reset` y `setValores`. | `FormularioLibro` |

### Utilidad (`src/utils/`)

* `filtrarLibros(libros, texto)`: filtra la lista de libros por título o autor, sin distinguir mayúsculas. Se usa en `App` junto con el filtro por estado.

### Otros cambios

* Nuevo componente `AutorList`, que muestra la lista de autores y reutiliza `useFetch`.
* Se agregó el recurso `autores` a `services/mock.js`.
* `App` ahora obtiene los libros con `useFetch` en lugar de `useState` y `useEffect` manuales.
* `FormularioLibro` ahora usa `useForm` en lugar de un `useState` por campo.
* Se eliminaron los componentes duplicados `LibroList` y `LibroForm`, que habían quedado sin uso.

## Sesión 11 - API conectada al frontend

* Nuevo `src/services/api.js` con `fetchApi(recurso)`, que pide `GET /<recurso>/` a la API de Django usando `axios`. Tiene la misma forma que `fetchMock`, así que funciona con `useFetch` sin modificar el hook.
* La URL base de la API se toma de la variable de entorno `VITE_API_URL` (archivo `.env`; la plantilla es `.env.example`) y nunca está escrita en el código. `.env` no se sube al repositorio.
* `AutorList` ahora consume el endpoint real `GET /api/autores/` en lugar de `fetchMock`.
* Estados de carga y error visibles: `useFetch` entrega `loading` y `error`; `fetchApi` convierte los errores de red o del servidor en mensajes legibles y `AutorList` los muestra con un botón "Reintentar".
* La lista de libros sigue usando `fetchMock` (agregar un libro y marcarlo como leído son cambios locales) hasta que el backend tenga el CRUD de libros, previsto para la Sesión 13.
* Se agregó la dependencia `axios` como cliente HTTP.

## Sesión 12 - Modelado y relaciones en el backend

* Modelos y relaciones definidas en las apps `catalogo` y `lectura` (incluyendo `Autor` y `Libro` con relación `ForeignKey`).
* Migraciones generadas y aplicadas con `python manage.py makemigrations` y `python manage.py migrate`.
* Modelos registrados en el panel de administración de Django para gestión directa desde el admin.

## Sesión 13 - CRUD completo en la API

### Endpoints implementados (`DefaultRouter` bajo `/api/`)

| Método | URL | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/autores/` | Lista todos los autores (incluye campo calculado `total_libros`) |
| `POST` | `/api/autores/` | Crea un nuevo autor (`201 Created`) |
| `GET` | `/api/autores/<id>/` | Muestra el detalle de un autor |
| `PUT` / `PATCH` | `/api/autores/<id>/` | Actualiza un autor existente |
| `DELETE` | `/api/autores/<id>/` | Elimina un autor (`204 No Content`) |
| `GET` | `/api/libros/` | Lista todos los libros con su autor asociado |
| `POST` | `/api/libros/` | Crea un libro vinculado a un autor (`201 Created`) |
| `GET` | `/api/libros/<id>/` | Muestra el detalle de un libro |
| `PUT` / `PATCH` | `/api/libros/<id>/` | Actualiza un libro existente |
| `DELETE` | `/api/libros/<id>/` | Elimina un libro (`204 No Content`) |

* `AutorSerializer` y `LibroSerializer` (`ModelSerializer`) con validaciones de campos y respuestas de error (`400` / `404`) verificadas en Postman.
* `AutorViewSet` y `LibroViewSet` (`ModelViewSet`) reemplazando la vista de solo lectura anterior.
* Flujo de trabajo con ramas (`feat/...`), Pull Requests, revisión y merge hacia `main` en GitHub.

## Sesión 14 - Integración final

* Conexión de extremo a extremo entre el frontend en React/Vite (`http://localhost:5173`) y la API de Django (`http://127.0.0.1:8000/api/`).
* Consumo de datos reales desde la base de datos para listar, crear, editar y eliminar autores y libros desde la interfaz visual.
* Manejo de estados de carga, errores de red/API y control de concurrencia en el flujo de la aplicación.

## Sesión 15 - Defensa del proyecto

* Demostración funcional en vivo del sistema completo (backend DRF + frontend React + base de datos).
* Preparación para cuestionario verbal individual sobre arquitectura, modelos, endpoints y flujo Git.
* Historial de commits y Pull Requests revisado con avance progresivo desde las primeras sesiones.
