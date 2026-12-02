// =============================================================================
// BLOQUE DE FUNCIONES(MATH.RANDOM)
// =============================================================================
function funcionA() {
    const amplitud = 10; // (20 - 10)
    const enteroBase = Math.floor(Math.random() * (amplitud + 1)) + 10;
    return enteroBase;
}

function funcionB() {
    const amplitud = 10;
    const enteroBase = Math.floor(Math.random() * (amplitud + 1));
    return Number((enteroBase / 10).toFixed(1));
}

function funcionC() {
    const minEscalado = 500;
    const maxEscalado = 1500;
    const enteroBase = Math.floor(Math.random() * (maxEscalado - minEscalado + 1)) + minEscalado;
    return Number((enteroBase / 100).toFixed(2));
}

function funcionD() {
    const amplitud = 5;
    const enteroBase = Math.floor(Math.random() * (amplitud + 1)) + 1;
    return enteroBase;
}

function funcionE() {
    const minEscalado = -1000;
    const maxEscalado = 1000;
    const enteroBase = Math.floor(Math.random() * (maxEscalado - minEscalado + 1)) + minEscalado;
    return Number((enteroBase / 1000).toFixed(3));
}

const numeroA = () => Math.floor(Math.random() * 101);

const numeroB = () => Math.floor(Math.random() * 2);

function F() {
    // Generamos un entero entre 0 y 2^53 (el límite seguro de JS)
    const maxGranEntero = 9007199254740991;
    const enteroAleatorio = Math.floor(Math.random() * (maxGranEntero + 1));
    return enteroAleatorio / maxGranEntero;
}

// =============================================================================
// EJERCICIO 3.1.2 FUNCIÓN GENERAR ALEATORIO
// =============================================================================
// @ts-check
/**
 * Genera un decimal en [0, 1) usando entropía segura de la Web Crypto API.
 * @returns {number}
 */
function cryptoRandomFloat() {
    const buffer = new Uint32Array(1);
    window.crypto.getRandomValues(buffer);
    return buffer / 4294967296;
}
/**
 * Genera un número aleatorio configuradamente seguro o pseudoaleatorio.
 *
 * @param {number} [min=0] - Límite inferior.
 * @param {number} [max=1] - Límite superior.
 * @param {number} [decimales=0] - Número de decimales requeridos.
 * @param {boolean} [seguro=false] - Si es true, utiliza Web Crypto API.
 * @returns {number}
 */
function generarAleatorio(min = 0, max = 1, decimales = 0, seguro = false) {
    if (min > max) {
        throw new Error("El valor mínimo no puede ser mayor que el máximo.");
    }

    // Selección del motor de aleatoriedad
    const randomFloat = seguro ? cryptoRandomFloat() : Math.random();

    if (decimales === 0) {
        // Generación de entero en rango cerrado [min, max]
        return Math.floor(randomFloat * (max - min + 1)) + min;
    }

    // Generación de número con decimales
    const valor = randomFloat * (max - min) + min;
    return Number(valor.toFixed(decimales));
}

// =============================================================================
// EJERCICIO 3.1.3 VALIDADOR DE FACTURACIÓN Y CONVERSIÓN NUMÉRICA
// =============================================================================
function calcularFactura(entradaPrecio, entradaIVA = 21) {
    // 1. Limpieza del string: eliminar espacios, sustituir comas por puntos y quitar símbolos
    let textoLimpio = String(entradaPrecio)
        .trim()
        .replace(",", ".")
        .replace(/[^0-9.]/g, "");

    const precioBase = Number.parseFloat(textoLimpio);
    const porcentajeIVA = Number.parseFloat(String(entradaIVA).replace(",", "."));

    // 2. Verificación estricta mediante Number.isNaN y Number.isFinite
    if (
        !Number.isFinite(precioBase) ||
        Number.isNaN(precioBase) ||
        precioBase <= 0
    ) {
        throw new Error("Por favor, introduce un importe numérico válido mayor que 0.");
    }

    // 3. Cálculos de IVA y PVP
    const cuotaIVA = precioBase * (porcentajeIVA / 100);
    const totalPVP = precioBase + cuotaIVA;

    // 4. Salida redondeada a 2 decimales con .toFixed(2)
    return {
        base: precioBase.toFixed(2) + " €",
        cuotaIVA: cuotaIVA.toFixed(2) + " €",
        totalPVP: totalPVP.toFixed(2) + " €"
    };
}
// Ejemplo de uso:
console.log(calcularFactura(" 120,50 € "));

// =============================================================================
// EJERCICIO 3.1.4 GENERADOR DE MATRÍCULAS DGT
// =============================================================================
function generarMatriculaDGT() {
    // 1. Generar 4 dígitos aleatorios (0 a 9999) rellenos con ceros
    const numero = Math.floor(Math.random() * 10000);
    const digitos = String(numero).padStart(4, "0");

    // 2. Consonantes válidas según norma DGT (sin vocales, Ñ ni Q)
    const consonantesValidas = "BCDFGHJKLMNPSTVWXYZ";
    let letras = "";

    for (let i = 0; i < 3; i++) {
        const indice = Math.floor(Math.random() * consonantesValidas.length);
        letras += consonantesValidas.charAt(indice);
    }

    return `${digitos}-${letras}`;
}
// Ejemplo de salida: "0089-KBC"
console.log("Matrícula DGT generada:", generarMatriculaDGT());
