
import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";

export function render() {
  const lista = document.querySelector("#lista");

  // 1. Vaciamos la lista para repintar desde cero
  lista.replaceChildren();

  // 2. Iteramos sobre los datos y generamos los nodos correspondientes
  estado.tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.textContent = tarea.texto;

    if (tarea.completada === true) {
        li.classList.add("completada");
    }

    const btnCompletar = document.createElement("button");
    btnCompletar.type = "button";
    btnCompletar.dataset.accion = "completar";
    btnCompletar.dataset.id = tarea.id;
    btnCompletar.textContent = tarea.completada ? "Marcar pendiente" : "Completar";

    const btnBorrar = document.createElement("button");
    btnBorrar.type = "button";
    btnBorrar.dataset.accion = "borrar";
    btnBorrar.dataset.id = tarea.id;
    btnBorrar.textContent = "Borrar";

    li.append(" ", btnCompletar, " ", btnBorrar);
    lista.append(li);
});

  // 3. Sincronizamos el recuento de pendientes
  const pendientes = contarPendientes(estado.tareas);
  const resumen = document.querySelector("#resumen");
  resumen.textContent = `Tienes ${pendientes} tareas pendientes`;

  const completadas = estado.tareas.length - pendientes;
  const btnLimpiar = document.querySelector("#btn-limpiar");
  btnLimpiar.disabled = completadas === 0;
}
