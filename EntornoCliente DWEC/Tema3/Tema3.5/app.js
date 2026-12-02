// @ts-check

// 1. Definimos los tipos HTML exactos de cada elemento del DOM con JSDoc
/** @type {HTMLDialogElement | null} */
const modalPaciente = document.querySelector("#modal-paciente");

/** @type {HTMLButtonElement | null} */
const btnAbrirModal = document.querySelector("#btn-abrir-modal");

/** @type {HTMLButtonElement | null} */
const btnCancelar = document.querySelector("#btn-cancelar");

/** @type {HTMLFormElement | null} */
const formPaciente = document.querySelector("#form-paciente");

/** @type {HTMLTableSectionElement | null} */
const cuerpoTabla = document.querySelector("#cuerpo-tabla");

let contadorID = 1001;

// 2. Abrir diálogo como modal
btnAbrirModal?.addEventListener("click", () => {
    formPaciente?.reset();
    modalPaciente?.showModal();
});

// 3. Cerrar el modal
btnCancelar?.addEventListener("click", () => modalPaciente?.close());

modalPaciente?.addEventListener("click", (e) => {
    if (e.target === modalPaciente) {
        modalPaciente.close();
    }
});

// 4. Captura del formulario e inserción dinámica en la tabla
formPaciente?.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!formPaciente) return; // Comprobación para descartar null

    const datos = new FormData(formPaciente);
    const nombre = String(datos.get("nombre"));
    const especialidad = String(datos.get("especialidad"));
    const fecha = String(datos.get("fecha"));

    const fila = document.createElement("tr");

    const tdId = document.createElement("td");
    tdId.textContent = `PAC-${contadorID++}`;

    const tdNombre = document.createElement("td");
    tdNombre.textContent = nombre;

    const tdEspecialidad = document.createElement("td");
    tdEspecialidad.textContent = especialidad;

    const tdFecha = document.createElement("td");
    tdFecha.textContent = fecha;

    fila.append(tdId, tdNombre, tdEspecialidad, tdFecha);
    cuerpoTabla?.appendChild(fila);

    emitirNotificacion(nombre, especialidad, fecha);

    formPaciente.reset();
    modalPaciente?.close();
});

// 5. Documentación de tipos para los parámetros de la función
/**
 * @param {string} nombre
 * @param {string} especialidad
 * @param {string} fecha
 */
async function emitirNotificacion(nombre, especialidad, fecha) {
    if (!("Notification" in window)) {
        console.warn("El navegador no soporta la Notification API.");
        return;
    }

    let permiso = Notification.permission;
    if (permiso === "default") {
        permiso = await Notification.requestPermission();
    }

    if (permiso === "granted") {
        new Notification("Cita Registrada con Éxito", {
            body: `Paciente: ${nombre}\nEspecialidad: ${especialidad}\nFecha: ${fecha}`,
            icon: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png"
        });
    }
}
