import "./style.css";
import { estado } from "./estado.js";
import { render } from "./dom.js";
import {
  agregarTarea, toggleTarea, borrarTarea, borrarCompletadas, obtenerEtiquetas, validarNuevaTarea,
} from "./tareas.js";
import { cargarTema, guardarTema, guardarTareas, guardarPreferencias } from "./storage.js";

const btnTema = document.querySelector("#btn-tema");
const formTarea = document.querySelector("#form-tarea");
const inputTarea = document.querySelector("#input-tarea");
const inputEtiqueta = document.querySelector("#input-etiqueta");
const errorTarea = document.querySelector("#error-tarea");
const errorEtiqueta = document.querySelector("#error-etiqueta");
const btnLimpiar = document.querySelector("#btn-limpiar");
const btnVaciar = document.querySelector("#btn-vaciar");
const lista = document.querySelector("#lista");
const inputBusqueda = document.querySelector("#busqueda");
const selectFiltro = document.querySelector("#filtro-estado");
const chkPendientesPrimero = document.querySelector("#chk-pendientes-primero");
const selectEtiqueta = document.querySelector("#filtro-etiqueta");
const btnResetFiltros = document.querySelector("#btn-reset-filtros");

function actualizarTareas(nuevasTareas) {
  estado.tareas = nuevasTareas;
  const etiquetaElegida = estado.filtroEtiqueta === "etiqueta:todas" ? "todas" : estado.filtroEtiqueta;

  if (estado.filtroEtiqueta !== "todas" && !obtenerEtiquetas(nuevasTareas).includes(etiquetaElegida)) {
    estado.filtroEtiqueta = "todas";
  }

  guardarTareas(nuevasTareas);
  render();
}

function aplicarTema(esOscuro) {
  document.body.classList.toggle("oscuro", esOscuro);
  btnTema.textContent = esOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

function cambiarTema() {
  const esOscuro = !document.body.classList.contains("oscuro");
  aplicarTema(esOscuro);
  guardarTema(esOscuro);
}

btnTema.addEventListener("click", cambiarTema);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    aplicarTema(false);
    guardarTema(false);
  }
});

function mostrarError(input, parrafoError, mensaje) {
  parrafoError.textContent = mensaje;
  input.classList.toggle("invalido", Boolean(mensaje));
  input.setAttribute("aria-invalid", String(Boolean(mensaje)));
}

inputTarea.addEventListener("input", () => mostrarError(inputTarea, errorTarea, ""));
inputEtiqueta.addEventListener("input", () => mostrarError(inputEtiqueta, errorEtiqueta, ""));

formTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const { esValido, errores, datos } = validarNuevaTarea(inputTarea.value, inputEtiqueta.value, estado.tareas);
  mostrarError(inputTarea, errorTarea, errores.texto);
  mostrarError(inputEtiqueta, errorEtiqueta, errores.etiqueta);

  if (!esValido) {
    const primerCampo = errores.texto ? inputTarea : inputEtiqueta;
    primerCampo.focus();
    return;
  }

  actualizarTareas(agregarTarea(estado.tareas, datos.texto, datos.etiqueta));
  inputTarea.value = "";
  inputEtiqueta.value = "";
  inputTarea.focus();
});

function actualizarPreferencias() {
  const { filtro, pendientesPrimero } = estado;
  guardarPreferencias({ filtro, pendientesPrimero });
  render();
}

inputBusqueda.addEventListener("input", (evento) => {
  estado.busqueda = evento.target.value;
  render();
});

selectFiltro.addEventListener("change", (evento) => {
  // Predicción: value devuelve "pendientes", el valor que reconoce filtrarTareas.
  estado.filtro = evento.target.value;
  // Fallo 3: guardar la lista filtrada en estado.tareas hacía desaparecer
  // las completadas incluso al volver a «Todas».
  actualizarPreferencias();
});

chkPendientesPrimero.addEventListener("change", (evento) => {
  // Predicción A: "on", false, true. Predicción B: 2, 2, true porque sort muta el array.
  // Fallo 4: value devolvía "on" incluso al desmarcar, así que las pendientes seguían arriba.
  estado.pendientesPrimero = evento.target.checked;
  actualizarPreferencias();
});

selectEtiqueta.addEventListener("change", (evento) => {
  estado.filtroEtiqueta = evento.target.value;
  render();
});

function sincronizarFiltros() {
  inputBusqueda.value = estado.busqueda;
  selectFiltro.value = estado.filtro;
  chkPendientesPrimero.checked = estado.pendientesPrimero;
}

btnResetFiltros.addEventListener("click", () => {
  estado.busqueda = "";
  estado.filtro = "todas";
  estado.pendientesPrimero = false;
  estado.filtroEtiqueta = "todas";
  sincronizarFiltros();
  actualizarPreferencias();
});

lista.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");

  if (!boton) {
    return;
  }

  const li = boton.closest("li");
  const id = Number(li.dataset.id);

  if (boton.dataset.accion === "completar") {
    actualizarTareas(toggleTarea(estado.tareas, id));
  }

  if (boton.dataset.accion === "borrar") {
    actualizarTareas(borrarTarea(estado.tareas, id));
  }
});

btnLimpiar.addEventListener("click", () => {
  actualizarTareas(borrarCompletadas(estado.tareas));
});

btnVaciar.addEventListener("click", () => {
  if (confirm("¿Seguro que quieres borrar todas las tareas?")) {
    actualizarTareas([]);
  }
});

aplicarTema(cargarTema());
sincronizarFiltros();
render();

console.table(estado.tareas);
