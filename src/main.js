import "./style.css";
import { estado } from "./estado.js";
import { render } from "./dom.js";

const titulo = document.querySelector("h1");
const btnTema = document.querySelector("#btn-tema");
const formTarea = document.querySelector("#form-tarea");
const inputTarea = document.querySelector("#input-tarea");
const lista = document.querySelector("#lista");

titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("oscuro");
});

formTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = inputTarea.value.trim();

  if (!texto) {
    return;
  }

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

render();

console.table(estado.tareas);
