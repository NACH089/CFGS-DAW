// @ts-check
/**
 * Crea o actualiza una cookie.
 * @param {string} nombre
 * @param {string} valor
 * @param {number} [diasExpiracion] - Tiempo de vida en días.
 * @param {string} [ruta="/"]
 */
function setCookie(nombre, valor, diasExpiracion, ruta = "/") {
    const valorCodificado = encodeURIComponent(valor);
    let cookieStr = `${encodeURIComponent(nombre)}=${valorCodificado}; path=${ruta}; SameSite=Lax`;

    if (diasExpiracion !== undefined) {
        const maxAge = diasExpiracion * 24 * 60 * 60; // Conversión a segundos
        cookieStr += `; max-age=${maxAge}`;
    }
    document.cookie = cookieStr;
}

/**
 * Obtiene el valor decodificado de una cookie por su nombre.
 * @param {string} nombre
 * @returns {string|null}
 */
function getCookie(nombre) {
    const claveBuscada = `${encodeURIComponent(nombre)}=`;
    const cookies = document.cookie.split(";");

    for (let c of cookies) {
        c = c.trim();
        if (c.indexOf(claveBuscada) === 0) {
            return decodeURIComponent(c.substring(claveBuscada.length));
        }
    }
    return null;
}

/**
 * Elimina una cookie fijando max-age=0.
 * @param {string} nombre
 * @param {string} [ruta="/"]
 */
function deleteCookie(nombre, ruta = "/") {
    document.cookie = `${encodeURIComponent(nombre)}=; max-age=0; path=${ruta}`;
}
