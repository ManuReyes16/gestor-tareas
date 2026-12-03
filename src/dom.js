
import { estado } from "./estado.js";
import { contarPendientes, contarCompletadas, filtrarTareas, obtenerEtiquetas } from "./tareas.js";

export function render() {
  const lista = document.querySelector("#lista");
  const selectEtiqueta = document.querySelector("#filtro-etiqueta");
  const visibles = filtrarTareas(estado.tareas, estado);

  const todas = document.createElement("option");
  todas.value = "todas";
  todas.textContent = "Todas las etiquetas";
  selectEtiqueta.replaceChildren(todas);
  obtenerEtiquetas(estado.tareas).forEach((etiqueta) => {
    const opcion = document.createElement("option");
    opcion.value = etiqueta === "todas" ? "etiqueta:todas" : etiqueta;
    opcion.textContent = etiqueta;
    selectEtiqueta.append(opcion);
  });
  selectEtiqueta.value = estado.filtroEtiqueta;

  // 1. Vaciamos la lista para repintar desde cero
  lista.replaceChildren();

  // 2. Iteramos sobre los datos y generamos los nodos correspondientes
  visibles.forEach((tarea) => {
    const li = document.createElement("li");
    li.dataset.id = String(tarea.id);

    const texto = document.createElement("span");
    texto.classList.add("texto");
    texto.textContent = tarea.texto;

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("etiqueta");
    etiqueta.textContent = tarea.etiqueta ?? "general";

    if (tarea.completada === true) {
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

  // 3. Sincronizamos el recuento de tareas
  const pendientes = contarPendientes(estado.tareas);
  const completadas = contarCompletadas(estado.tareas);
  const resumen = document.querySelector("#resumen");
  resumen.textContent = `${completadas} completadas · ${pendientes} pendientes · Mostrando ${visibles.length} de ${estado.tareas.length}`;

  const btnLimpiar = document.querySelector("#btn-limpiar");
  btnLimpiar.disabled = completadas === 0;
  const btnVaciar = document.querySelector("#btn-vaciar");
  btnVaciar.disabled = estado.tareas.length === 0;
}
