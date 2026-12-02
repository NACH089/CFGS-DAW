// @ts-check

/**
 * Structure of the Paciente object
 * @typedef {Object} Paciente
 * @property {string} id
 * @property {string} nombre
 * @property {string} especialidad
 * @property {string} fecha
 */

// 1. Selección y tipado de elementos del DOM
/** @type {HTMLDialogElement | null} */
const modal = document.querySelector("#modal-paciente");

/** @type {HTMLButtonElement | null} */
const btnAbrirModal = document.querySelector("#btn-abrir-modal");

/** @type {HTMLButtonElement | null} */
const btnCancelar = document.querySelector("#btn-cancelar");

/** @type {HTMLFormElement | null} */
const form = document.querySelector("#form-paciente");

/** @type {HTMLTableSectionElement | null} */
const cuerpoTabla = document.querySelector("#cuerpo-tabla");

// 2. Cargar datos guardados previamente en localStorage
/** @type {Paciente[]} */
let pacientes = JSON.parse(localStorage.getItem("citas_pacientes") || "[]");

// 3. Función para renderizar las filas en la tabla
function renderizarTabla() {
    if (!cuerpoTabla) return;
    cuerpoTabla.replaceChildren();

    pacientes.forEach((p) => {
        const fila = document.createElement("tr");

        const tdId = document.createElement("td");
        tdId.textContent = p.id;

        const tdNombre = document.createElement("td");
        tdNombre.textContent = p.nombre;

        const tdEspecialidad = document.createElement("td");
        tdEspecialidad.textContent = p.especialidad;

        const tdFecha = document.createElement("td");
        tdFecha.textContent = p.fecha;

        fila.append(tdId, tdNombre, tdEspecialidad, tdFecha);
        cuerpoTabla.appendChild(fila);
    });
}

// 4. Abrir la ventana modal
btnAbrirModal?.addEventListener("click", () => {
    form?.reset();
    modal?.showModal();
});

// 5. Cerrar la ventana modal (botón cancelar o clic fuera)
btnCancelar?.addEventListener("click", () => modal?.close());

modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.close();
    }
});

// 6. Guardar cita en el array y en localStorage
form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form) return;

    const datos = new FormData(form);

    /** @type {Paciente} */
    const nuevoPaciente = {
        id: `PAC-${Date.now().toString().slice(-4)}`,
        nombre: String(datos.get("nombre")),
        especialidad: String(datos.get("especialidad")),
        fecha: String(datos.get("fecha"))
    };

    pacientes.push(nuevoPaciente);
    localStorage.setItem("citas_pacientes", JSON.stringify(pacientes));

    renderizarTabla();
    form.reset();
    modal?.close();
});

// Carga inicial al abrir o refrescar la página
renderizarTabla();
