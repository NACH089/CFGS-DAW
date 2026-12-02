// @ts-nocheck

// 1. Definición de fechas base (Junio es el mes 6)
const fechaPublicacionNotas = new Temporal.PlainDate(2027, 6, 15);
console.log("1. Publicación provisional de notas:", fechaPublicacionNotas.toString()); // "2027-06-15"

// 2. Cálculo de plazos legales (Demostración de inmutabilidad)
const fechaFinAlegaciones = fechaPublicacionNotas.add({ days: 3 });
const fechaResolucionDefinitiva = fechaFinAlegaciones.add({ weeks: 2 });

console.log("2a. Fin del plazo de alegaciones (+3 días):", fechaFinAlegaciones.toString()); // "2027-06-18"
console.log("2b. Publicación de resolución definitiva (+2 semanas):", fechaResolucionDefinitiva.toString()); // "2027-07-02"

// Comprobación estricta de que la variable original no ha mutado
const noHaMutado = fechaPublicacionNotas.toString() === "2027-06-15";
console.log("2c. ¿La fecha de publicación inicial se mantiene intacta?:", noHaMutado); // true

// 3. Auditoría de cuenta atrás
const hoy = Temporal.Now.plainDateISO();
const tiempoRestante = hoy.until(fechaPublicacionNotas, { largestUnit: "months" });
console.log(`3. Cuenta atrás hasta el inicio: ${tiempoRestante.months} meses y ${tiempoRestante.days} días (${tiempoRestante.toString()})`);

// 4. Sincronización de apertura de sede internacional
const aperturaMadrid = Temporal.ZonedDateTime.from({
    timeZone: "Europe/Madrid",
    year: 2027,
    month: 6,
    day: 15,
    hour: 9,
    minute: 0,
    second: 0
});
const aperturaTokyo = aperturaMadrid.withTimeZone("Asia/Tokyo");

console.log("4a. Apertura de sede en Madrid:", aperturaMadrid.toString()); // "2027-06-15T09:00:00+02:00[Europe/Madrid]"
console.log("4b. Equivalente en Tokio para el alumno:", aperturaTokyo.toString()); // "2027-06-15T16:00:00+09:00[Asia/Tokyo]"
