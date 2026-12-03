import { estado } from "./estado.js";
import { contarPendientes, contarCompletadas, filtrarTareas, obtenerEtiquetas } from "./tareas.js";

export function render() {
  const lista = document.querySelector("#lista");
  const resumen = document.querySelector("#resumen");
  const btnLimpiar = document.querySelector("#btn-limpiar");
  const btnVaciar = document.querySelector("#btn-vaciar");
  const selectEtiqueta = document.querySelector("#filtro-etiqueta");

  const visibles = filtrarTareas(estado.tareas, {
    busqueda: estado.busqueda,
    filtro: estado.filtro,
    pendientesPrimero: estado.pendientesPrimero,
    filtroEtiqueta: estado.filtroEtiqueta,
  });

  const opcionTodas = document.createElement("option");
  opcionTodas.value = "todas";
  opcionTodas.textContent = "Todas las etiquetas";
  selectEtiqueta.replaceChildren(opcionTodas);

  const etiquetas = obtenerEtiquetas(estado.tareas);

  etiquetas.forEach((etiqueta) => {
    const opcion = document.createElement("option");
    opcion.value = etiqueta;
    opcion.textContent = etiqueta;
    selectEtiqueta.append(opcion);
  });

  selectEtiqueta.value = estado.filtroEtiqueta;

  lista.replaceChildren();

  visibles.forEach((tarea) => {
    const li = document.createElement("li");
    li.dataset.id = String(tarea.id);

    const texto = document.createElement("span");
    texto.classList.add("texto");
    texto.textContent = tarea.texto;

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("etiqueta");
    etiqueta.textContent = tarea.etiqueta ?? "general";

    if (tarea.completada) {
      li.classList.add("completada");
    }

    const btnCompletar = document.createElement("button");
    btnCompletar.type = "button";
    btnCompletar.dataset.accion = "completar";
    btnCompletar.textContent = tarea.completada ? "Marcar pendiente" : "Completar";

    const btnBorrar = document.createElement("button");
    btnBorrar.type = "button";
    btnBorrar.dataset.accion = "borrar";
    btnBorrar.textContent = "Borrar";

    li.append(texto, etiqueta, btnCompletar, btnBorrar);
    lista.append(li);
  });

  if (visibles.length === 0) {
    const vacio = document.createElement("li");
    vacio.classList.add("vacio");
    vacio.textContent = estado.tareas.length === 0
      ? "No hay tareas todavía."
      : "Ninguna tarea coincide con los filtros.";

    lista.append(vacio);
  }

  const pendientes = contarPendientes(estado.tareas);
  const completadas = contarCompletadas(estado.tareas);

  resumen.textContent = `${completadas} completadas · ${pendientes} pendientes · Mostrando ${visibles.length} de ${estado.tareas.length}`;

  btnLimpiar.disabled = completadas === 0;
  btnVaciar.disabled = estado.tareas.length === 0;
}