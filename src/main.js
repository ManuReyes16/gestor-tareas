import "./style.css";
import { estado } from "./estado.js";
import { render } from "./dom.js";
import { borrarCompletadas } from "./tareas.js";

const titulo = document.querySelector("h1");
const btnTema = document.querySelector("#btn-tema");
const formTarea = document.querySelector("#form-tarea");
const inputTarea = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form");
const btnLimpiar = document.querySelector("#btn-limpiar");
const lista = document.querySelector("#lista");

titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

function cambiarTema() {
  document.body.classList.toggle("oscuro");
  btnTema.textContent = document.body.classList.contains("oscuro")
    ? "☀️ Modo claro"
    : "🌙 Modo oscuro";
}

btnTema.addEventListener("click", cambiarTema);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    document.body.classList.remove("oscuro");
    btnTema.textContent = "🌙 Modo oscuro";
  }
});

formTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = inputTarea.value.trim();

  if (!texto) {
    errorForm.textContent = "Escribe una tarea antes de añadir.";
    inputTarea.focus();
    return;
  }

  const duplicada = estado.tareas.some((tarea) =>
    tarea.texto.trim().toLowerCase() === texto.toLowerCase()
  );

  if (duplicada) {
    errorForm.textContent = "Esa tarea ya está en la lista.";
    return;
  }

  errorForm.textContent = "";
  const id = Math.max(0, ...estado.tareas.map((tarea) => tarea.id)) + 1;
  estado.tareas.push({ id, texto, completada: false });
  inputTarea.value = "";
  render();
});

lista.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");

  if (!boton) {
    return;
  }

  const id = Number(boton.dataset.id);

  if (boton.dataset.accion === "completar") {
    const tarea = estado.tareas.find((tarea) => tarea.id === id);
    tarea.completada = !tarea.completada;
  }

  if (boton.dataset.accion === "borrar") {
    estado.tareas = estado.tareas.filter((tarea) => tarea.id !== id);
  }

  render();
});

btnLimpiar.addEventListener("click", () => {
  estado.tareas = borrarCompletadas(estado.tareas);
  render();
});

render();

console.table(estado.tareas);
