let i = 2;
// console.log(i++ * ++i);
let a = i++;
console.log(a);
console.log(i);
console.log(++a);
console.log(a++);
console.log(a);

//===========================================================================================================================//

function esCodigoValido(codigo) {
    if (codigo === null || codigo.length !== 4) {
        return false;
    }
    for (let i = 0; i < codigo.length; i++) {
        if (codigo[i] < "0" || codigo[i] > "9") {
            return false;
        }
    }
    return true;
}

let codigo;
do {
    codigo = prompt("Introduce un código numérico de 4 dígitos:");
} while (codigo !== null && !esCodigoValido(codigo));

if (codigo === null) {
    console.log("Operación cancelada por el usuario.");
} else {
    console.log("Código válido introducido: " + codigo);
}

//===========================================================================================================================//

// ¿Qué valor se imprimirá en la consola al ejecutar la función `obtenerConfig()` y cuál es la razón técnica de dicho comportamiento?
function obtenerConfig() {
return
{
puerto: 8080
};
}
console.log(obtenerConfig());

//===========================================================================================================================//

// Al intentar ejecutar este script en un entorno estándar, ¿qué error sintáctico o de ejecución se producirá en primer lugar?
function calcularDescuento(PrecioBase) {
Const porcentaje = 0.15;
if (PrecioBase > 100) {
Alert("Descuento aplicado");
return PrecioBase * porcentaje;
}
return 0;
}

//===========================================================================================================================//

// ¿Qué sucede al ejecutar este fragmento de código en un navegador web?
"use strict";
let texto = "hola";
texto[0] = "b";
console.log(texto);

//===========================================================================================================================//

// ¿Cuál es el resultado de la ejecución de estas sentencias?
const usuario = { nombre: "Marcos", edad: 20 };
usuario.nombre = "Laura";
usuario = { nombre: "Pedro" };

//===========================================================================================================================//

// ¿Qué secuencia de cadenas devolverá la ejecución de este comando?
console.log(typeof NaN, typeof null, typeof 50n);

//===========================================================================================================================//

// ¿Cuáles serán los valores finales impresos para las variables `x`, `y` y `z`?
let x = 5;
let y = x++;
let z = ++x;
console.log(x, y, z);

//===========================================================================================================================//

// ¿Qué valores tendrán las variables `puerto` y `titulo` tras ejecutar estas sentencias?
let puerto = 0;
let titulo = "";

puerto ??= 8080;
titulo ||= "Sin Título";

console.log(puerto, titulo);

//===========================================================================================================================//

// ¿Cuál es la secuencia exacta de valores booleanos devuelta por la consola?
console.log(0 == false, 0 === false, null == undefined, null === undefined);

//===========================================================================================================================//

// ¿Qué ocurre al ejecutar la sentencia `console.log`?
let alumno = { nombre: "Carlos", contacto: null };
console.log(alumno.contacto?.telefono);

//===========================================================================================================================//

// ¿Qué valor se guardará en la variable `resultado`?
let resultado = (1 + 2, 3 + 4);
console.log(resultado);

//===========================================================================================================================//

// ¿Qué devolverá la inspección con `typeof` para las variables `i` y `j` fuera de sus respectivos bucles?
for (var i = 0; i < 3; i++) {}
for (let j = 0; j < 3; j++) {}

console.log(typeof i, typeof j);

//===========================================================================================================================//

// ¿Cuál es la primera respuesta del navegador al ejecutar la función `probarHoisting()`?
function probarHoisting() {
console.log(a);
console.log(b);
var a = 10;
let b = 20;
}
probarHoisting();

//===========================================================================================================================//

// ¿Qué valor se imprimirá en la consola cuando se invoque la función `gestionar()`?
let curso = "Global";

function gestionar() {
let curso = "LocalFunción";
if (true) {
let curso = "LocalBloque";
console.log(curso);
}
}
gestionar();

//===========================================================================================================================//

// ¿Qué ocurre al ejecutar estas instrucciones?
function procesar() {
resultadoFuga = 100;
}
procesar();
console.log(window.resultadoFuga);

//===========================================================================================================================//

// ¿Qué valores y tipos de datos mostrará la consola?
let res1 = "10" + 2;
let res2 = "10" - 2;
console.log(res1, typeof res1, res2, typeof res2);

//===========================================================================================================================//

// ¿Qué valores absolutos se guardarán en las variables `a` y `b`?
let a = Number("42px");
let b = parseInt("42px", 10);
console.log(a, b);

//===========================================================================================================================//

// ¿Qué respuesta emite el motor de JavaScript al ejecutar esta concatenación?
const id = Symbol("uid");
console.log("ID: " + id);

//===========================================================================================================================//

// ¿Qué resultado se obtiene en la consola?
const grande = 100n;
const normal = 50;
const total = grande + normal;
console.log(total);

//===========================================================================================================================//

// ¿Qué salidas se mostrarán en la consola?
if ("0") {
console.log("Paso A");
}
if ("0" == false) {
console.log("Paso B");
}

//===========================================================================================================================//

// ¿Qué texto se imprimirá en la consola y por qué motivo?
let opcion = "1";
switch (opcion) {
case 1:
console.log("Numérico");
break;
case "1":
console.log("Texto");
break;
default:
console.log("Default");
}

//===========================================================================================================================//

// ¿Qué mensajes se imprimirán en la consola?
let valor = 2;
switch (valor) {
case 1:
console.log("Uno");
case 2:
console.log("Dos");
case 3:
console.log("Tres");
break;
default:
console.log("Default");
}

//===========================================================================================================================//

// ¿Qué salida se obtiene al ejecutar este código?
var opcion = 99;
switch (opcion) {
default:
console.log("Default");
case 1:
console.log("Uno");
break;
case 2:
console.log("Dos");
}

//===========================================================================================================================//

// ¿Cuántas veces aparecerá la palabra "Ejecutado" en la consola?
const activo = false;
const lanzar = () => console.log("Ejecutado");

activo && lanzar();
activo || lanzar();

//===========================================================================================================================//

// Según la fórmula Complejidad=1+Número de puntos de decisión, ¿cuál es la complejidad ciclomática de la función `calcularRatio`?
function calcularRatio(a, b) {
if (typeof a !== "number" || typeof b !== "number") return null;
if (b === 0) return 0;
return a / b;
}

//===========================================================================================================================//

// ¿Qué array resultará impreso en la consola y cuál es la causa de este resultado?
const numeros = [2, 4, 6, 8, 9];
for (let i = 0; i < numeros.length; i++) {
if (numeros[i] % 2 === 0) {
numeros.splice(i, 1);
}
}
console.log(numeros);

//===========================================================================================================================//

// ¿Qué claves se imprimirán en la consola durante la ejecución?
Array.prototype.extra = "método";
const lista = ["a", "b"];

for (const x in lista) {
console.log(x);
}

//===========================================================================================================================//

// ¿Qué sucede al ejecutar este fragmento de código?
const valores = [10, 20, 30];
valores.forEach((val) => {
if (val === 20) break;
console.log(val);
});

//===========================================================================================================================//

// ¿Qué texto se imprimirá en la consola durante la ejecución?
bucleExterior: for (let i = 1; i <= 2; i++) {
for (let j = 1; j <= 2; j++) {
if (i === 1 && j === 2) {
break bucleExterior;
}
console.log(`i−{j}`);
}
}

//===========================================================================================================================//

// ¿Qué impacto tiene la asignación `contador = "diez"` en un editor profesional como Visual Studio Code?
// @ts-check
/** @type {number} */
let contador = 10;
contador = "diez";

//===========================================================================================================================//

// ¿Qué anotación se preservará en el archivo de distribución comprimido por empaquetadores como Vite o Terser?
/*!
* Licencia Oficial del Proyecto MIT
* Conservar en producción
*/
// Comentario de desarrollo

//===========================================================================================================================//

// ¿Qué valores resultantes se asignarán a `tasaA` y `tasaB`?
let tasaA = 0 || 15;
let tasaB = 0 ?? 15;
console.log(tasaA, tasaB);

//===========================================================================================================================//

// ¿Qué salida exacta devolverá la consola?
const fn = function() {};
const arr = [1, 2, 3];
console.log(typeof fn, typeof arr);

//===========================================================================================================================//

// ¿Qué ocurre al invocar la función `ajustar()`?
"use strict";
function ajustar() {
limite = 50;
}
ajustar();

//===========================================================================================================================//

// ¿Qué valor se imprimirá en la consola al finalizar el bloque?
let contador = 10;
do {
contador++;
} while (contador < 5);
console.log(contador);

//===========================================================================================================================//

// ¿Qué secuencia de valores booleanos devolverá la consola?
console.log(!!"0", !![], !!null);

//===========================================================================================================================//