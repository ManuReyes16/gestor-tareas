export function contarPendientes(tareas) {
  return tareas.filter((tarea) => !tarea.completada).length;
}

export function contarCompletadas(tareas) {
  return tareas.filter((tarea) => tarea.completada).length;
}

export function agregarTarea(tareas, texto, etiqueta = "general") {
  const id = Math.max(0, ...tareas.map((tarea) => tarea.id)) + 1;
  return [...tareas, { id, texto, etiqueta, completada: false }];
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
  const etiquetaElegida = filtroEtiqueta === "etiqueta:todas" ? "todas" : filtroEtiqueta;

  const visibles = tareas.filter((tarea) => {
    const etiqueta = tarea.etiqueta ?? "general";
    if (filtro === "pendientes" && tarea.completada) return false;
    if (filtro === "completadas" && !tarea.completada) return false;
    if (filtroEtiqueta !== "todas" && etiqueta !== etiquetaElegida) return false;
    return tarea.texto.toLowerCase().includes(termino) || etiqueta.includes(termino);
  });

  return pendientesPrimero
    ? visibles.toSorted((a, b) => Number(a.completada) - Number(b.completada))
    : visibles;
}

// Predicción: «js-dom» da true sin anclas y false con ellas.
// «ab1» da false con la primera expresión y «dom» da true con la segunda.
// Fallo 2: «dom!!» se aceptaba porque la expresión sin ^ y $ solo comprobaba una parte de la etiqueta.
const formatoEtiqueta = /^[a-z0-9-]{2,15}$/;

export function validarNuevaTarea(texto, etiqueta, tareas) {
  texto = texto.trim();
  etiqueta = etiqueta.trim().toLowerCase();
  const errores = { texto: "", etiqueta: "" };

  if (!texto) {
    errores.texto = "Escribe una tarea antes de añadir.";
  } else if (texto.length < 3) {
    errores.texto = "La tarea debe tener al menos 3 caracteres.";
  } else if (texto.length > 80) {
    errores.texto = "La tarea debe tener como máximo 80 caracteres.";
  } else if (tareas.some((tarea) => tarea.texto.trim().toLowerCase() === texto.toLowerCase())) {
    errores.texto = "Esa tarea ya está en la lista.";
  }

  if (etiqueta && !formatoEtiqueta.test(etiqueta)) {
    errores.etiqueta = "Solo minúsculas, números y guiones (de 2 a 15 caracteres).";
  }

  return {
    esValido: !errores.texto && !errores.etiqueta,
    errores,
    datos: { texto, etiqueta: etiqueta || "general" },
  };
}
