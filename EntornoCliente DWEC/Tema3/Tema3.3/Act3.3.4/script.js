// @ts-check
/** @type {Window | null} Referencia a la ventana auxiliar */
let miVentana = null;

const btnAbrir = document.getElementById("btnAbrir");
const btnAumentar = document.getElementById("btnAumentar");
const btnDesplazar = document.getElementById("btnDesplazar");
const btnFoco = document.getElementById("btnFoco");
const btnCerrar = document.getElementById("btnCerrar");
const estadoPopUp = document.getElementById("estadoPopUp");

// Apertura y detección del bloqueador de pop-ups
btnAbrir?.addEventListener("click", () => {
    miVentana = window.open(
        "auxiliar.html",
        "ventanaAuxiliar",
        "width=500,height=400,popup=yes"
    );

    // Verificación de bloqueo por parte del navegador
    if (!miVentana || miVentana.closed || typeof miVentana.closed === "undefined") {
        if (estadoPopUp) estadoPopUp.textContent = "⚠️ El bloqueador de ventanas emergentes ha bloqueado la apertura.";
    } else {
        if (estadoPopUp) estadoPopUp.textContent = "✅ Ventana abierta con éxito.";
    }
});

// 1. Aumentar tamaño +40px
btnAumentar?.addEventListener("click", () => {
    if (miVentana && !miVentana.closed) {
        miVentana.resizeBy(40, 40);
    } else {
        alert("La ventana auxiliar no está abierta.");
    }
});

// 2. Desplazar +30px hacia abajo
btnDesplazar?.addEventListener("click", () => {
    if (miVentana && !miVentana.closed) {
        miVentana.moveBy(0, 30);
    } else {
        alert("La ventana auxiliar no está abierta.");
    }
});

// 3. Traer al frente (Focus)
btnFoco?.addEventListener("click", () => {
    if (miVentana && !miVentana.closed) {
        miVentana.focus();
    } else {
        alert("La ventana auxiliar no está abierta.");
    }
});

// 4. Cerrar ventana
btnCerrar?.addEventListener("click", () => {
    if (miVentana && !miVentana.closed) {
        miVentana.close();
        if (estadoPopUp) estadoPopUp.textContent = "ℹ️ Ventana cerrada.";
    } else {
        alert("La ventana ya está cerrada o no se ha abierto.");
    }
});
