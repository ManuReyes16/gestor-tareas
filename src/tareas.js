export function contarPendientes(tareas) {
  return tareas.filter((tarea) => !tarea.completada).length;
}

export function contarCompletadas(tareas) {
  return tareas.filter((tarea) => tarea.completada).length;
}

export function agregarTarea(tareas, texto, etiqueta = "general") {
  const id = Math.max(0, ...tareas.map((tarea) => tarea.id)) + 1;
  const nuevaTarea = { id, texto, etiqueta, completada: false };
  return [...tareas, nuevaTarea];
}

export function toggleTarea(tareas, id) {
  return tareas.map((tarea) =>
    tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
  );
}

export function borrarTarea(tareas, id) {
  return tareas.filter((tarea) => tarea.id !== id);
}

export function borrarCompletadas(tareas) {
  return tareas.filter((tarea) => !tarea.completada);
}

export function obtenerEtiquetas(tareas) {
  return [...new Set(tareas.map((tarea) => tarea.etiqueta ?? "general"))].toSorted();
}

export function filtrarTareas(tareas, opciones = {}) {
  const { busqueda = "", filtro = "todas", pendientesPrimero = false, filtroEtiqueta = "todas" } = opciones;
  const termino = busqueda.trim().toLowerCase();

  const visibles = tareas.filter((tarea) => {
    const etiqueta = tarea.etiqueta ?? "general";

    if (filtro === "pendientes" && tarea.completada) return false;
    if (filtro === "completadas" && !tarea.completada) return false;
    if (filtroEtiqueta !== "todas" && etiqueta !== filtroEtiqueta) return false;
    if (termino && !tarea.texto.toLowerCase().includes(termino)) return false;

    return true;
  });

  return pendientesPrimero
    ? visibles.toSorted((a, b) => Number(a.completada) - Number(b.completada))
    : visibles;
}

const REGEX_ETIQUETA = /^[a-záéíóúñ0-9-]{2,15}$/;

export function validarNuevaTarea(texto, etiqueta, tareas) {
  const textoLimpio = texto.trim();
  const etiquetaLimpia = etiqueta.trim().toLowerCase();
  const errores = { texto: "", etiqueta: "" };

  if (textoLimpio === "") {
    errores.texto = "Escribe una tarea antes de añadir.";
  } else if (textoLimpio.length < 3) {
    errores.texto = "La tarea debe tener al menos 3 caracteres.";
  } else if (tareas.some((tarea) => tarea.texto.trim().toLowerCase() === textoLimpio.toLowerCase())) {
    errores.texto = "Esa tarea ya está en la lista.";
  }

  if (etiquetaLimpia && !REGEX_ETIQUETA.test(etiquetaLimpia)) {
    errores.etiqueta = "La etiqueta debe tener de 2 a 15 caracteres: solo letras, números o guiones, sin espacios.";
  }

  return {
    esValido: errores.texto === "" && errores.etiqueta === "",
    errores,
    datos: { texto: textoLimpio, etiqueta: etiquetaLimpia || "general" },
  };
}