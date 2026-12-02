// @ts-check

const tarjeta = document.querySelector("#tarjeta");
const btnOscuro = document.querySelector("#btn-oscuro");
const btnExito = document.querySelector("#btn-exito");
const btnError = document.querySelector("#btn-error");
const btnReset = document.querySelector("#btn-reset");

// Requisito B: Texto dinámico en botón con contains()
btnOscuro?.addEventListener("click", () => {
    document.body.classList.toggle("modo-oscuro");

    if (document.body.classList.contains("modo-oscuro")) {
        btnOscuro.textContent = "Modo Claro";
    } else {
        btnOscuro.textContent = "Modo Oscuro";
    }
});

// Requisito A: Pasar a estado de error usando replace()
btnError?.addEventListener("click", () => {
    if (tarjeta) {
        if (tarjeta.classList.contains("estado-pendiente")) {
            tarjeta.classList.replace("estado-pendiente", "estado-error");
        } else if (tarjeta.classList.contains("estado-completado")) {
            tarjeta.classList.replace("estado-completado", "estado-error");
        } else {
            tarjeta.classList.add("estado-error");
        }
        tarjeta.textContent = "Estado actual: Error en la tarea.";
    }
});

btnExito?.addEventListener("click", () => {
    if (tarjeta) {
        tarjeta.classList.replace("estado-pendiente", "estado-completado");
        tarjeta.classList.replace("estado-error", "estado-completado");
        tarjeta.textContent = "Estado actual: ¡Tarea completada!";
    }
});

btnReset?.addEventListener("click", () => {
    if (tarjeta) {
        tarjeta.className = "caja estado-pendiente";
        tarjeta.textContent = "Estado actual: Tarea pendiente de revisión.";
    }
});
