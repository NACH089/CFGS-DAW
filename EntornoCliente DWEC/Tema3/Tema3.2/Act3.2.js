// =========================================================================
//                          EJERCICIO 3.2.1
//==========================================================================
function auditarEntorno() {
    const info = {
        idioma: navigator.language, // Idioma configurado [3]
        enLinea: navigator.onLine ? "Conectado" : "Sin conexión", // Estado de red [3]
        viewport: `${window.innerWidth} x ${window.innerHeight} px`, // Dimensiones interiores [4]
        pantallaFisica: `${screen.width} x ${screen.height} px` // Resolución del monitor [5]
    };

    console.table(info);
}

// =========================================================================
//                          EJERCICIO 3.2.2
//==========================================================================
function analizarURL() {
    const urlActual = window.location; // Objeto location [7]

    console.log("Protocolo:", urlActual.protocol); // Ej: 'https:' [8]
    console.log("Servidor (hostname):", urlActual.hostname); // Ej: 'localhost' [8]
    console.log("Puerto:", urlActual.port || "Por defecto"); // [8]
    console.log("Ruta (pathname):", urlActual.pathname); // [8]
    console.log("Parámetros (search):", urlActual.search); // Query string [8]
}

function recargarPagina() {
    location.reload(); // Recarga la página [9]
}


// =========================================================================
//                          EJERCICIO 3.2.3
//==========================================================================
function registrarEventoRed(estado) {
    const ahora = Temporal.Now.plainDateTimeISO();
    console.log(`[${ahora.toString()}] Estado de red: ${estado}`);
}

// Escuchadores de eventos de conectividad en la ventana [6]
window.addEventListener("online", () => registrarEventoRed("Conexión Estable"));
window.addEventListener("offline", () => registrarEventoRed("Sin Conexión"));

function redirigirSoporte() {
    // Sobrescribe el historial para evitar volver a la página con error [9]
    location.replace("./soporte.html");
}


// =========================================================================
//                          EJERCICIO 3.2.5
//==========================================================================
// Diccionario de contenidos para la SPA [13, 14]
const vistas = {
    inicio: "<h1>Inicio</h1><p>Bienvenido al portal del departamento.</p>",
    contacto: "<h1>Contacto</h1><p>Departamento de Informática - IES Kursaal.</p>",
    modulos: {
        todos: "<h1>Módulos DAW</h1><p>1º: Programación, BD, LM, SI | 2º: DWEC, DWES, DIW, Despliegue</p>",
        primero: "<h1>Módulos 1º DAW</h1><p>Filtro activo 1º: Programación, BD, LM, SI</p>",
        segundo: "<h1>Módulos 2º DAW</h1><p>Filtro activo 2º: DWEC, DWES, DIW, Despliegue</p>"
    }
};

const contenedor = document.getElementById("contenedor-vista");

// Actualización selectiva del DOM según el estado [14]
function actualizarVista(estado) {
    if (!estado || estado.seccion === "inicio") {
        contenedor.innerHTML = vistas.inicio;
    } else if (estado.seccion === "contacto") {
        contenedor.innerHTML = vistas.contacto;
    } else if (estado.seccion === "modulos") {
        if (estado.filtro === "primero") contenedor.innerHTML = vistas.modulos.primero;
        else if (estado.filtro === "segundo") contenedor.innerHTML = vistas.modulos.segundo;
        else contenedor.innerHTML = vistas.modulos.todos;
    }
}

// Navegación principal (pushState crea entrada en el historial) [14]
document.getElementById("btn-inicio")?.addEventListener("click", () => {
    const estado = { seccion: "inicio" };
    history.pushState(estado, "", "/inicio");
    actualizarVista(estado);
});

document.getElementById("btn-modulos")?.addEventListener("click", () => {
    const estado = { seccion: "modulos" };
    history.pushState(estado, "", "/modulos");
    actualizarVista(estado);
});

document.getElementById("btn-contacto")?.addEventListener("click", () => {
    const estado = { seccion: "contacto" };
    history.pushState(estado, "", "/contacto");
    actualizarVista(estado);
});

// Filtros de estado (replaceState sobrescribe la entrada actual sin duplicar historial) [14]
document.getElementById("btn-filtro-1")?.addEventListener("click", () => {
    const estado = { seccion: "modulos", filtro: "primero" };
    history.replaceState(estado, "", "/modulos?curso=1");
    actualizarVista(estado);
});

document.getElementById("btn-filtro-2")?.addEventListener("click", () => {
    const estado = { seccion: "modulos", filtro: "segundo" };
    history.replaceState(estado, "", "/modulos?curso=2");
    actualizarVista(estado);
});

// Sincronización con los botones Atrás / Adelante del navegador [14]
window.onpopstate = (event) => {
    actualizarVista(event.state);
};