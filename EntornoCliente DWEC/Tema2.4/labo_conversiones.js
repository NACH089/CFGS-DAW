// =========================================================
// TEMA 2.4 - EJERCICIO 2: laboratorio_conversiones.js
// =========================================================

const btnAnalizar = document.getElementById("btnAnalizar");
const txtEntrada = document.getElementById("txtEntrada");
const pantallaSalida = document.getElementById("pantallaSalida");

function analizarCoercion() {
    const entradaTexto = txtEntrada.value.trim();

    // HITO 1: Normalización de la entrada mediante JSON.parse y try/catch
    let valorReal;
    try {
        valorReal = JSON.parse(entradaTexto);
    } catch (error) {
        if (entradaTexto === "undefined") {
            valorReal = undefined;
        } else if (entradaTexto === "NaN") {
            valorReal = NaN;
        } else {
            valorReal = entradaTexto;
        }
    }

    // HITO 2: Conversiones explícitas e inspección de tipos
    const tipoOriginal = typeof valorReal;
    const comoNumero = Number(valorReal);
    const comoString = String(valorReal);
    const comoBoolean = Boolean(valorReal);

    // HITO 3: Detección de anomalías de coerción
    let alertasHTML = "";
    if (entradaTexto === '"0"' || (typeof valorReal === "string" && valorReal === "0")) {
        alertasHTML += `<div class="alerta">⚠ Aviso: La cadena "0" es un texto no vacío, por lo que se evalúa como TRUTHY en Boolean().</div>`;
    }
    if (Array.isArray(valorReal) && valorReal.length === 0) {
        alertasHTML += `<div class="alerta">⚠ Aviso: Una matriz vacía [] se coerciona numéricamente al valor 0.</div>`;
    }

    // HITO 4: Prueba en vivo de Suma vs Resta (+ vs -)
    const resultadoSuma = valorReal + 10;
    const resultadoResta = valorReal - 10;

    // HITO 5: Control estricto de NaN con Number.isNaN()
    if (Number.isNaN(comoNumero)) {
        alertasHTML += `<div class="alerta">✖ Conversión numérica fallida: No es un número válido (NaN).</div>`;
    }

    // HITO 6: Inyección estructurada de los resultados en el DOM
    pantallaSalida.innerHTML = `
    <strong>Dato original:</strong> <span class="valor-resaltado">${String(valorReal)}</span> (typeof: ${tipoOriginal})<br>
    --------------------------------------------------<br>
    <strong>Como Número [Number(x)]:</strong> <span class="valor-resaltado">${comoNumero}</span> (typeof: ${typeof comoNumero})<br>
    <strong>Como Cadena [String(x)]:</strong> <span class="valor-resaltado">"${comoString}"</span> (typeof: ${typeof comoString})<br>
    <strong>Como Booleano [Boolean(x)]:</strong> <span class="valor-resaltado">${comoBoolean}</span> (typeof: ${typeof comoBoolean})<br>
    --------------------------------------------------<br>
    <strong>Prueba (+ 10):</strong> <span class="valor-resaltado">${resultadoSuma}</span> (typeof: ${typeof resultadoSuma})<br>
    <strong>Prueba (- 10):</strong> <span class="valor-resaltado">${resultadoResta}</span> (typeof: ${typeof resultadoResta})<br>
    ${alertasHTML}
`;
}

btnAnalizar.addEventListener("click", analizarCoercion);
