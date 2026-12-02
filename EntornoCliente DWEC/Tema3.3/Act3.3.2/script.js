// @ts-check

const btnSubir = document.getElementById("btnSubir");

btnSubir?.addEventListener("click", () => {
    // Desplazamiento absoluto hacia las coordenadas (0, 0) con animación fluida
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    });
});
