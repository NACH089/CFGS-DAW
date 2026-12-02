// @ts-check

/**
 * Valida si la letra de control introducida corresponde al número de DNI español [1, 2].
 * 
 * @description Comprueba la validez del DNI calculando el módulo (resto) de la división 
 * del número entre 23 y contrastándolo contra la secuencia oficial de control [2, 3].
 * 
 * @param {number} numeroDNI - Parte numérica del DNI (entero positivo de hasta 8 dígitos) [4].
 * @param {string} letra - Letra de control a verificar [4].
 * 
 * @returns {boolean} Retorna `true` si la letra de control es válida; de lo contrario `false` [4].
 */
function validarDNI(numeroDNI, letra) {
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    return letras[numeroDNI % 23] === letra.toUpperCase();
}
