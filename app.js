import readline from "readline";

// Estructuras de datos (del Paso 2)
let tareas = [];
let categorias = {
  Estudio: [],
  Trabajo: [],
  Personal: []
};

// Interfaz de lectura/escritura en consola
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
      agregarTarea();
      return;
    case "2":
      listarTareas(false);
      break;
    case "3":
      listarTareas(true);
      break;
    case "4":
      marcarCompletada();
      return;
    case "5":
      listarPorCategoria();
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

function agregarTarea() {
  rl.question("Título de la tarea: ", (titulo) => {
    rl.question("Descripción: ", (descripcion) => {
      rl.question("Categoría (Estudio/Trabajo/Personal): ", (categoria) => {
        categoria = categoria.trim();

        // Validamos que la categoría exista en nuestro diccionario
        if (!categorias.hasOwnProperty(categoria)) {
          console.log(`Categoría no válida. Usa: ${Object.keys(categorias).join(", ")}`);
          mostrarMenu();
          return;
        }

        const nuevaTarea = {
          id: tareas.length + 1,
          titulo: titulo.trim(),
          descripcion: descripcion.trim(),
          categoria: categoria,
          completada: false
        };

        tareas.push(nuevaTarea);
        categorias[categoria].push(nuevaTarea.id);

        console.log(`✅ Tarea "${nuevaTarea.titulo}" agregada con id ${nuevaTarea.id}.`);
        mostrarMenu();
      });
    });
  });
}

function listarTareas(filtroCompletada) {
  const filtradas = tareas.filter((t) => t.completada === filtroCompletada);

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

function marcarCompletada() {
  rl.question("Ingresa el id de la tarea a completar: ", (idIngresado) => {
    const id = parseInt(idIngresado.trim());

    const tarea = tareas.find((t) => t.id === id);

    if (!tarea) {
      console.log(`No existe ninguna tarea con id ${id}.`);
      mostrarMenu();
      return;
    }

    if (tarea.completada) {
      console.log(`La tarea "${tarea.titulo}" ya estaba completada.`);
      mostrarMenu();
      return;
    }

    tarea.completada = true;
    console.log(`✅ Tarea "${tarea.titulo}" marcada como completada.`);
    mostrarMenu();
  });
}

function listarPorCategoria() {
  rl.question(`Categoría (${Object.keys(categorias).join(", ")}): `, (categoria) => {
    categoria = categoria.trim();

    if (!categorias.hasOwnProperty(categoria)) {
      console.log(`Categoría no válida. Usa: ${Object.keys(categorias).join(", ")}`);
      mostrarMenu();
      return;
    }

    const idsDeLaCategoria = categorias[categoria];

    if (idsDeLaCategoria.length === 0) {
      console.log(`No hay tareas en la categoría "${categoria}".`);
      mostrarMenu();
      return;
    }

    console.log(`\n--- Tareas en "${categoria}" ---`);
    idsDeLaCategoria.forEach((id) => {
      const tarea = tareas.find((t) => t.id === id);
      const estado = tarea.completada ? "Completada" : "Pendiente";
      console.log(`[${tarea.id}] ${tarea.titulo} - ${estado}`);
    });

    mostrarMenu();
  });
}

mostrarMenu();