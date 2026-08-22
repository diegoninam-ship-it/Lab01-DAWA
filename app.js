import readline from "readline";
import { agregarTarea, listarTareas, marcarCompletada, listarPorCategoria } from "./tareas.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function mostrarMenu() {
  console.log("\n===== GESTOR DE TAREAS =====");
  console.log("1. Agregar tarea");
  console.log("2. Listar tareas pendientes");
  console.log("3. Listar tareas completadas");
  console.log("4. Marcar tarea como completada");
  console.log("5. Listar tareas por categoría");
  console.log("6. Salir");
  rl.question("Elige una opción: ", manejarOpcion);
}

function manejarOpcion(opcion) {
  switch (opcion.trim()) {
    case "1":
      pedirNuevaTarea();
      return;
    case "2":
      mostrarListado(false); // pendientes
      break;
    case "3":
      mostrarListado(true); // completadas
      break;
    case "4":
      pedirIdParaCompletar();
      return;
    case "5":
      pedirCategoria();
      return;
    case "6":
      console.log("¡Hasta luego!");
      rl.close();
      return;
    default:
      console.log("Opción no válida.");
  }
  mostrarMenu();
}

function pedirNuevaTarea() {
  rl.question("Título de la tarea: ", (titulo) => {
    rl.question("Descripción: ", (descripcion) => {
      rl.question("Categoría (Estudio/Trabajo/Personal): ", (categoria) => {
        const resultado = agregarTarea(titulo, descripcion, categoria);

        if (resultado.error) {
          console.log(resultado.error);
        } else {
          console.log(`✅ Tarea "${resultado.tarea.titulo}" agregada con id ${resultado.tarea.id}.`);
        }
        mostrarMenu();
      });
    });
  });
}

function mostrarListado(filtroCompletada) {
  const filtradas = listarTareas(filtroCompletada);

  if (filtradas.length === 0) {
    console.log("No hay tareas en este estado.");
    return;
  }

  const titulo = filtroCompletada ? "COMPLETADAS" : "PENDIENTES";
  console.log(`\n--- Tareas ${titulo} ---`);
  filtradas.forEach((t) => {
    console.log(`[${t.id}] ${t.titulo} (${t.categoria}) - ${t.descripcion}`);
  });
}

function pedirIdParaCompletar() {
  rl.question("Ingresa el id de la tarea a completar: ", (idIngresado) => {
    const resultado = marcarCompletada(idIngresado);

    if (resultado.error) {
      console.log(resultado.error);
    } else if (resultado.yaCompletada) {
      console.log(`La tarea "${resultado.tarea.titulo}" ya estaba completada.`);
    } else {
      console.log(`✅ Tarea "${resultado.tarea.titulo}" marcada como completada.`);
    }
    mostrarMenu();
  });
}

function pedirCategoria() {
  rl.question("Categoría (Estudio, Trabajo, Personal): ", (categoria) => {
    const resultado = listarPorCategoria(categoria);

    if (resultado.error) {
      console.log(resultado.error);
    } else if (resultado.vacio) {
      console.log(`No hay tareas en la categoría "${resultado.categoria}".`);
    } else {
      console.log(`\n--- Tareas en "${resultado.categoria}" ---`);
      resultado.tareasDeCategoria.forEach((t) => {
        const estado = t.completada ? "Completada" : "Pendiente";
        console.log(`[${t.id}] ${t.titulo} - ${estado}`);
      });
    }
    mostrarMenu();
  });
}

mostrarMenu();