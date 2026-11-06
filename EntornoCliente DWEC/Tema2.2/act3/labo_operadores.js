function procesarEvaluacion() {
    const txtA = document.getElementById("campoValor1").value.trim();
    const txtB = document.getElementById("campoValor2").value.trim();
    const visor = document.getElementById("pantallaSalida");

    // Conversión segura de cadenas literales a primitivos reales usando JSON.parse
    let valA, valB;
    try {
        valA = JSON.parse(txtA);
    } catch (e) {
        valA = txtA; // Si no es JSON válido, lo trata como string puro
    }

    try {
        valB = JSON.parse(txtB);
    } catch (e) {
        valB = txtB;
    }

    // Evaluaciones de tipos y operaciones
    const tipoA = typeof valA;
    const tipoB = typeof valB;
    const igualdadAbstracta = (valA == valB);
    const igualdadEstricta = (valA === valB);
    const operacionOr = valA || valB;
    const operacionNullish = valA ?? valB;
    // 1. Nuevas evaluaciones requeridas
    const operacionAnd = valA && valB;
    const dobleNegacionA = !!valA;

    // 2. Control de límite seguro de enteros
    let mensajeAviso = "";
    if (typeof valA === "number" && valA > Number.MAX_SAFE_INTEGER) {
        mensajeAviso = `<div class="aviso">Aviso: Precisión comprometida. Utiliza BigInt (sufijo n) para operar en este rango.</div>`;
    }

    visor.innerHTML = `
    <strong>Operando A:</strong> <span class="resaltado">${String(valA)}</span> (typeof: ${tipoA})<br>
    <strong>Operando B:</strong> <span class="resaltado">${String(valB)}</span> (typeof: ${tipoB})<br>
    --------------------------------------------------<br>
    <strong>Igualdad abstracta (A == B):</strong> ${igualdadAbstracta}<br>
    <strong>Igualdad estricta   (A === B):</strong> ${igualdadEstricta}<br>
    <strong>Cortocircuito OR    (A || B):</strong> ${String(operacionOr)}<br>
    <strong>Coalescencia nula   (A ?? B):</strong> ${String(operacionNullish)}
    <strong>Cortocircuito AND (A &amp;&amp; B):</strong> ${String(operacionAnd)}<br>
    <strong>Doble negación (!!A):</strong> ${dobleNegacionA}<br /> ${mensajeAviso}
    `;
}

document.getElementById("btnEvaluar").addEventListener("click", procesarEvaluacion);
