// @ts-check

const caja = document.getElementById("caja");
const btnModificar = document.getElementById("btnModificar");
const btnRestablecer = document.getElementById("btnRestablecer");

// Añadir la clase que modifica las dimensiones y el borde
btnModificar?.addEventListener("click", () => {
    caja?.classList.add("caja-modificada");
});

// Restablecer eliminando la clase
btnRestablecer?.addEventListener("click", () => {
    caja?.classList.remove("caja-modificada");
});
