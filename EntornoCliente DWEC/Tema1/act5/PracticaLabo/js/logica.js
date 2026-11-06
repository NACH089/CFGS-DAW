// Función para cambiar el color del botón
function cambiarColorBotón() {
    const boton = document.getElementById("btnColor");

    // Si el fondo actual es azul, cambia a verde; si no, vuelve a azul
    if (boton.style.backgroundColor === "green") {
        boton.style.backgroundColor = "#007bff";
    } else {
        boton.style.backgroundColor = "green";
    }
}
// Escuchamos el evento click sobre el botón una vez cargado el DOM
document.addEventListener("DOMContentLoaded", function () {
    const boton = document.getElementById("btnColor");
    if (boton) {
        boton.addEventListener("click", cambiarColorBotón);
    }
});
