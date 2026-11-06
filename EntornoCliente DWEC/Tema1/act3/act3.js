function comprobar(respuesta) {
    if (respuesta == true) {
        document.getElementById("pregunta").style.color = "green";
    } else {
        document.getElementById("pregunta").style.color = "red";
    }
}


const imagenes = [
    "assets/pic1.jpg",
    "assets/pic2.jpg",
    "assets/pic3.jpg",
    "assets/pic4.jpg"
];
// Variable para controlar qué imagen se está mostrando actualmente.
let indiceActual = 0;
/* Avanza a la siguiente imagen de forma cíclica al hacer clic */
function cambiarImagen() {
    // Incrementa el índice y vuelve a 0 cuando alcanza la longitud del array.
    indiceActual = (indiceActual + 1) % imagenes.length;
    // Localiza el elemento en el DOM y actualiza el atributo src.
    const img = document.getElementById("fotograma").src = imagenes[indiceActual];
}
