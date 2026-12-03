import { cargarTareas, cargarPreferencias } from "./storage.js";

const tareasIniciales = [
  { id: 1, texto: "Instalar Node y Vite", etiqueta: "entorno", completada: true },
  { id: 2, texto: "Crear el proyecto gestor-tareas", etiqueta: "vite", completada: false },
  { id: 3, texto: "Configurar el entorno de desarrollo", etiqueta: "entorno", completada: false },
  { id: 4, texto: "Mostrar las tareas en pantalla", etiqueta: "dom", completada: false },
];

const preferencias = cargarPreferencias();

export const estado = {
  tareas: cargarTareas(tareasIniciales),
  busqueda: "",
  filtro: preferencias.filtro,
  pendientesPrimero: preferencias.pendientesPrimero,
  filtroEtiqueta: "todas",
};