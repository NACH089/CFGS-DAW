// @ts-check

/**
 * @typedef {Object} Producto
 * @property {number} id
 * @property {string} nombre
 * @property {number} precio
 */

const elArticulos = document.getElementById("totalArticulos");
const elImporte = document.getElementById("totalImporte");

// Actualiza la pantalla leyendo el estado actual de localStorage
function actualizarVista() {
    /** @type {Producto[]} */
    const carrito = JSON.parse(localStorage.getItem("carrito_tienda") || "[]");
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);

    if (elArticulos) elArticulos.textContent = String(carrito.length);
    if (elImporte) elImporte.textContent = total.toFixed(2);
}

// 1. Añadir producto al carrito
document.getElementById("btnAñadir")?.addEventListener("click", () => {
    /** @type {Producto[]} */
    const carrito = JSON.parse(localStorage.getItem("carrito_tienda") || "[]");
    carrito.push({ id: 101, nombre: "Cable Cat 6A", precio: 4.50 });

    localStorage.setItem("carrito_tienda", JSON.stringify(carrito));
    actualizarVista(); // En la pestaña actual actualizamos manualmente
});

// 2. Vaciar carrito
document.getElementById("btnVaciar")?.addEventListener("click", () => {
    localStorage.removeItem("carrito_tienda");
    actualizarVista();
});

// 3. Abrir una nueva pestaña del navegador
document.getElementById("btnAbrirPestana")?.addEventListener("click", () => {
    window.open(window.location.href, "_blank");
});

// 4. ESCUCHAR CAMBIOS PRODUCIDOS EN OTRAS PESTAÑAS (storage event)
window.addEventListener("storage", (e) => {
    if (e.key === "carrito_tienda") {
        actualizarVista();
    }
});

// Carga inicial
actualizarVista();
