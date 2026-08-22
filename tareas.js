import { tareas, categorias } from "./data.js";

export function agregarTarea(titulo, descripcion, categoria) {
  categoria = categoria.trim();

  if (!categorias.hasOwnProperty(categoria)) {
    return { error: `Categoría no válida. Usa: ${Object.keys(categorias).join(", ")}` };
  }

  const nuevaTarea = {
    id: tareas.length + 1,
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    categoria: categoria,
    completada: false
  };

  tareas.push(nuevaTarea);
  categorias[categoria].push(nuevaTarea.id);

  return { tarea: nuevaTarea };
}

export function listarTareas(filtroCompletada) {
  return tareas.filter((t) => t.completada === filtroCompletada);
}

export function marcarCompletada(idIngresado) {
  const id = parseInt(idIngresado.trim());
  const tarea = tareas.find((t) => t.id === id);

  if (!tarea) {
    return { error: `No existe ninguna tarea con id ${id}.` };
  }
  if (tarea.completada) {
    return { yaCompletada: true, tarea };
  }

  tarea.completada = true;
  return { tarea };
}

export function listarPorCategoria(categoria) {
  categoria = categoria.trim();

  if (!categorias.hasOwnProperty(categoria)) {
    return { error: `Categoría no válida. Usa: ${Object.keys(categorias).join(", ")}` };
  }

  const idsDeLaCategoria = categorias[categoria];

  if (idsDeLaCategoria.length === 0) {
    return { vacio: true, categoria };
  }

  const tareasDeCategoria = idsDeLaCategoria.map((id) => tareas.find((t) => t.id === id));
  return { tareasDeCategoria, categoria };
}