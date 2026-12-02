// *! 2 Modificación 2: Activación del modo estricto al inicio del archivo
"use strict";

const visor = document.getElementById("pantallaTerminal");

function registrar(texto, clase = "") {
    const linea = document.createElement("div");
    if (clase) linea.className = clase;
    linea.textContent = texto;
    visor.appendChild(linea);
}

// *! 1 Modificación 1: Declaración de la constante global para la prueba de sombreado.
const TASA = 0.21;

function probarSombreado() {
    // Sombreado (Shadowing): La variable local opaca temporalmente a la global
    const TASA = 0.10;
    registrar(" ->; TASA local (dentro de función): " + TASA, "resaltado-ok");
}

document.getElementById("btnEjecutar").addEventListener("click", () => {
    visor.innerHTML = "";
    registrar("=== INICIANDO AUDITORIA DE AMBITOS ===");

    // 1. Ámbito de Bloque Aislado
    {
        var testigoVar = "Creada con var en bloque";
        let testigoLet = "Creada con let en bloque";
    }

    // Comprobación de visibilidad de testigoVar
    if (typeof testigoVar !== "undefined") {
        registrar("✓ 'testigoVar' se fugó del bloque: " + testigoVar, "resaltado-ok");
    } else {
        registrar("✗ 'testigoVar' no es accesible.", "resaltado-error");
    }

    // Comprobación de visibilidad de testigoLet
    try {
        let lectura = testigoLet;
        registrar("✓ 'testigoLet' es accesible: " + lectura, "resaltado-ok");
    } catch (e) {
        registrar("✗ 'testigoLet' fue destruida al salir del bloque (ReferenceError).", "resaltado-error");
    }

    // 2. Comprobación de Contaminación del Objeto Window
    var variableGlobalVar = "Dato con var";
    let variableGlobalLet = "Dato con let";

    if (window.variableGlobalVar === "Dato con var") {
        registrar("⚠ 'variableGlobalVar' contaminó el objeto global window.", "resaltado-error");
    }

    if (typeof window.variableGlobalLet === "undefined") {
        registrar("✓ 'variableGlobalLet' NO contamina window (Entorno limpio).", "resaltado-ok");
    }

    // *! 3 Ejecución de la Modificación 1 (Sombreado / Shadowing)
    registrar("\\n--- PRUEBA DE SOMBREADO (SHADOWING) ---");
    registrar("-&gt; TASA global (antes): " + TASA, "resaltado-ok");
    probarSombreado();
    registrar("-&gt; TASA global (después): " + TASA + " (Permanece intacta)", "resaltado-ok");

    // *! 4 Ejecución de la Modificación 2 (Aviso con 'use strict')
    registrar("\\n--- PRUEBA DE MODO ESTRICTO ('use strict') ---");
    try {
        // Intentamos asignar una variable sin declararla previamente
        saldoSinDeclarar = 500;
    } catch (e) {
        registrar("✗ Error bloqueado por 'use strict': " + e.message, "resaltado-error");
    }

    registrar("=== FIN DE LA AUDITORIA ===");
});
