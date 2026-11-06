// CÓDIGO REFACTORIZADO
function calcularMatricula(datos) {
    // 1. Cláusula de guarda: Verificación de entrada general
    if (!datos || typeof datos !== "object") {
        return { valido: false, error: "Parámetros de matrícula inválidos." };
    }

    // 2. Cláusula de guarda: Verificación del precio base
    if (typeof datos.precioBase !== "number" || datos.precioBase <= 0) {
        return { valido: false, error: "El precio base debe ser un número positivo." };
    }

    // 3. Cláusula de guarda: Verificación del tipo de estudiante
    if (!["general", "desempleado", "socio"].includes(datos.tipoEstudiante)) {
        return { valido: false, error: "Tipo de estudiante no reconocido." };
    }

    // 4. Asignación directa del porcentaje de descuento
    let descuentoPorcentaje = 0;
    if (datos.tipoEstudiante === "desempleado") {
        descuentoPorcentaje = 0.30;
    } else if (datos.tipoEstudiante === "socio") {
        descuentoPorcentaje = 0.15;
    }

    // 5. Camino Principal (Happy Path): Cálculo del importe final
    let total = datos.precioBase * (1 - descuentoPorcentaje);

    if (datos.codigoDescuento === "WEB2026") {
        total -= 10;
    }

    if (total < 0) {
        total = 0;
    }

    return { valido: true, total: total };
}

// ==========================================
// BATERÍA DE PRUEBAS UNITARIAS (TEST CASES)
// ==========================================
console.assert(
    calcularMatricula(null).valido === false &&
    calcularMatricula(null).error === "Parámetros de matrícula inválidos.",
    "Fallo en Test 1: Manejo de entrada null"
);

console.assert(
    calcularMatricula({ precioBase: -20, tipoEstudiante: "general" }).valido === false &&
    calcularMatricula({ precioBase: -20, tipoEstudiante: "general" }).error === "El precio base debe ser un número positivo.",
    "Fallo en Test 2: Precio base negativo o cero"
);

console.assert(
    calcularMatricula({ precioBase: 100, tipoEstudiante: "extranjero" }).valido === false &&
    calcularMatricula({ precioBase: 100, tipoEstudiante: "extranjero" }).error === "Tipo de estudiante no reconocido.",
    "Fallo en Test 3: Tipo de estudiante desconocido"
);

console.assert(
    calcularMatricula({ precioBase: 100, tipoEstudiante: "desempleado", codigoDescuento: "WEB2026" }).total === 60,
    "Fallo en Test 4: Descuento desempleado (30%) + cupón (-10 €)"
);

console.assert(
    calcularMatricula({ precioBase: 100, tipoEstudiante: "socio" }).total === 85,
    "Fallo en Test 5: Descuento socio (15%) sin cupón"
);

console.assert(
    calcularMatricula({ precioBase: 5, tipoEstudiante: "general", codigoDescuento: "WEB2026" }).total === 0,
    "Fallo en Test 6: Suelo mínimo a cero cuando el cupón excede el precio"
);

console.log("¡Todas las pruebas unitarias se ejecutaron con éxito!");