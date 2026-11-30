export function filtrarLibros(libros, texto) {
  const q = texto.trim().toLowerCase();
  if (!q) return libros;
  return libros.filter(
    (l) =>
      (l.titulo || "").toLowerCase().includes(q) ||
      String(l.autor_nombre || l.autor || "").toLowerCase().includes(q)
  );
}