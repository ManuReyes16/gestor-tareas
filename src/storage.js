const CLAVE_TAREAS = "gestor_tareas_v1";
const CLAVE_TEMA = "gestor_tema_v1";
const CLAVE_PREFERENCIAS = "gestor_preferencias_v1";

export function cargarTareas(tareasPorDefecto) {
  const guardado = localStorage.getItem(CLAVE_TAREAS);

  if (guardado === null) {
    return tareasPorDefecto;
  }

  try {
    const tareas = JSON.parse(guardado);

    if (Array.isArray(tareas)) {
      return tareas;
    }

    return tareasPorDefecto;
  } catch (error) {
    return tareasPorDefecto;
  }
}

export function guardarTareas(tareas) {
  localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas));
}

export function cargarTema() {
  const tema = localStorage.getItem(CLAVE_TEMA);
  return tema === "oscuro";
}

export function guardarTema(esOscuro) {
  localStorage.setItem(CLAVE_TEMA, esOscuro ? "oscuro" : "claro");
}

export function cargarPreferencias() {
  const guardado = localStorage.getItem(CLAVE_PREFERENCIAS);
  const preferenciasPorDefecto = { filtro: "todas", pendientesPrimero: false };

  if (guardado === null) {
    return preferenciasPorDefecto;
  }

  try {
    return JSON.parse(guardado);
  } catch (error) {
    return preferenciasPorDefecto;
  }
}

export function guardarPreferencias(preferencias) {
  localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify(preferencias));
}