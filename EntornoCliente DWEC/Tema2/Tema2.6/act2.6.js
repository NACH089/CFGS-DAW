const inputCodigo = document.getElementById("codigoInput");
const btnValidar = document.getElementById("btnValidar");
const mensaje = document.getElementById("mensajeSalida");

btnValidar.addEventListener("click", () => {
    const codigo = inputCodigo.value.trim();

    // Comprobamos si está vacío, si no tiene 4 caracteres o si no es un número
    const esInvalido = !codigo || codigo.length !== 4 || isNaN(codigo);

    if (esInvalido) {
        mensaje.textContent = "Error: Debe ser un número de exactamente 4 dígitos.";
        mensaje.style.color = "red";
    } else {
        mensaje.textContent = `¡Código correcto aceptado!: ${codigo}`;
        mensaje.style.color = "green";
    }
});
