import "./style.css";
import { estado } from "./estado.js";
import { render } from "./dom.js";
import { agregarTarea, toggleTarea, borrarTarea, borrarCompletadas, obtenerEtiquetas, validarNuevaTarea } from "./tareas.js";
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

  const etiquetas = obtenerEtiquetas(estado.tareas);

  if (estado.filtroEtiqueta !== "todas" && !etiquetas.includes(estado.filtroEtiqueta)) {
    estado.filtroEtiqueta = "todas";
  }

  guardarTareas(estado.tareas);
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
}

inputTarea.addEventListener("input", () => {
  mostrarError(inputTarea, errorTarea, "");
});

inputEtiqueta.addEventListener("input", () => {
  mostrarError(inputEtiqueta, errorEtiqueta, "");
});

formTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const resultado = validarNuevaTarea(inputTarea.value, inputEtiqueta.value, estado.tareas);

  mostrarError(inputTarea, errorTarea, resultado.errores.texto);
  mostrarError(inputEtiqueta, errorEtiqueta, resultado.errores.etiqueta);

  if (!resultado.esValido) {
    if (resultado.errores.texto) {
      inputTarea.focus();
    } else {
      inputEtiqueta.focus();
    }

    return;
  }

  const nuevasTareas = agregarTarea(estado.tareas, resultado.datos.texto, resultado.datos.etiqueta);
  actualizarTareas(nuevasTareas);

  inputTarea.value = "";
  inputEtiqueta.value = "";
  inputTarea.focus();
});

inputBusqueda.addEventListener("input", (evento) => {
  estado.busqueda = evento.target.value;
  render();
});

function actualizarPreferencias() {
  guardarPreferencias({
    filtro: estado.filtro,
    pendientesPrimero: estado.pendientesPrimero,
  });

  render();
}

selectFiltro.addEventListener("change", (evento) => {
  estado.filtro = evento.target.value;
  actualizarPreferencias();
});

chkPendientesPrimero.addEventListener("change", (evento) => {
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
  selectEtiqueta.value = estado.filtroEtiqueta;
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
  const confirmar = confirm("¿Seguro que quieres borrar todas las tareas?");

  if (confirmar) {
    actualizarTareas([]);
  }
});

aplicarTema(cargarTema());
sincronizarFiltros();
render();