// Predicción: C1 muestra "[object Object]"; C2, "428" y "string".
// C3 devuelve []; C4 devuelve null porque la clave no existe.
const claveTareas = "gestor_tareas_v1";
const claveTema = "gestor_tema_v1";
const clavePreferencias = "gestor_preferencias_v1";

export function cargarTareas(tareasPorDefecto) {
  // Fallo 1: tratar "[]" como ausencia recuperaba las tareas de ejemplo.
  // Un JSON roto dejaba la pantalla en blanco si JSON.parse se ejecutaba sin try/catch.
  try {
    const guardado = localStorage.getItem(claveTareas);
    if (guardado === null) return tareasPorDefecto;

    const tareas = JSON.parse(guardado);
    return Array.isArray(tareas) ? tareas : tareasPorDefecto;
  } catch {
    return tareasPorDefecto;
  }
}

export function guardarTareas(tareas) {
  localStorage.setItem(claveTareas, JSON.stringify(tareas));
}

export function cargarTema() {
  return localStorage.getItem(claveTema) === "oscuro";
}

export function guardarTema(esOscuro) {
  localStorage.setItem(claveTema, esOscuro ? "oscuro" : "claro");
}

// La búsqueda suele ser temporal y la etiqueta elegida puede dejar de existir.
export function cargarPreferencias() {
  const porDefecto = { filtro: "todas", pendientesPrimero: false };

  try {
    const preferencias = JSON.parse(localStorage.getItem(clavePreferencias));
    if (!preferencias) return porDefecto;

    return {
      filtro: ["todas", "pendientes", "completadas"].includes(preferencias.filtro)
        ? preferencias.filtro
        : porDefecto.filtro,
      pendientesPrimero: preferencias.pendientesPrimero === true,
    };
  } catch {
    return porDefecto;
  }
}

export function guardarPreferencias(preferencias) {
  localStorage.setItem(clavePreferencias, JSON.stringify(preferencias));
}
