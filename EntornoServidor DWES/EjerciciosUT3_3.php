<?php
/**
 * EJERCICIO 1a: Suma 5 números e imprime el resultado.
 * @param int $n1 Primero número.
 * @param int $n2 Segundo número.
 * @param int $n3 Tercer número.
 * @param int $n4 Cuarto número.
 * @param int $n5 Quinto número.
 * @return void No devuelve valor.
 */
function sumarCincoNumeros(int $n1, int $n2, int $n3, int $n4, int $n5): void {
    $suma = $n1 + $n2 + $n3 + $n4 + $n5;
    echo "<p>La suma de ($n1, $n2, $n3, $n4, $n5) es: <strong>$suma</strong></p>";
}

/**
 * EJERCICIO 1b: Divide el primer número entre el segundo capturando división por cero.
 * @param int $n1 Dividendo (0-9).
 * @param int $n2 Divisor (0-9).
 * @param int $n3 Parámetro adicional.
 * @param int $n4 Parámetro adicional.
 * @param int $n5 Parámetro adicional.
 * @return float|string Resultado de la división o mensaje de error.
 * @throws Exception Si el divisor es 0.
 */
function dividirAleatorios(int $n1, int $n2, int $n3, int $n4, int $n5) {
    if ($n2 === 0) {
        throw new Exception("Error: Intento de división por cero (el segundo valor generado fue 0).");
    }
    return $n1 / $n2;
}

/**
 * EJERCICIO 1c: Calcula el volumen de un cilindro.
 * @param float $radio Radio de la base.
 * @param float $altura Altura del cilindro.
 * @return float Volumen del cilindro.
 */
function calcularVolumenCilindro(float $radio, float $altura): float {
    $pi = 3.1416; // O M_PI
    return $pi * ($radio ** 2) * $altura;
}

/**
 * EJERCICIO 2.1: Inicializa un array con números aleatorios entre min y max.
 * @param int $numero_de_elementos Cantidad de elementos del array.
 * @param int $min Límite inferior.
 * @param int $max Límite superior.
 * @return array Array generado.
 */
function inicializar_array(int $numero_de_elementos, int $min, int $max): array {
    $resultado = [];
    for ($i = 0; $i < $numero_de_elementos; $i++) {
        $resultado[] = rand($min, $max);
    }
    return $resultado;
}

/**
 * EJERCICIO 2.2 / 6: Imprime el contenido de un array en una tabla HTML de 2 columnas.
 * @param array $array Array a mostrar.
 * @return void
 */
function imprimir_array(array $array): void {
    echo "<table>";
    echo "<thead><tr><th>Posición</th><th>Valor</th></tr></thead><tbody>";
    foreach ($array as $posicion => $valor) {
        echo "<tr><td>$posicion</td><td>$valor</td></tr>";
    }
    echo "</tbody></table>";
}

/**
 * EJERCICIO 3: Calcula la media matemática de un array numérico.
 * @param array $array Array de entrada.
 * @return float Media calculada.
 */
function calcular_media(array $array): float {
    if (count($array) === 0) return 0;
    return array_sum($array) / count($array);
}

/**
 * EJERCICIO 4: Devuelve el valor máximo de un array.
 * @param array $array Array de entrada.
 * @return int|float Valor máximo.
 */
function calcular_maximo(array $array) {
    return max($array);
}

/**
 * EJERCICIO 5: Devuelve el valor mínimo de un array.
 * @param array $array Array de entrada.
 * @return int|float Valor mínimo.
 */
function calcular_minimo(array $array) {
    return min($array);
}

/**
 * EJERCICIO 9A: Suma dos valores verificando que sean numéricos.
 * @param mixed $num1
 * @param mixed $num2
 * @return float|int
 * @throws Exception Si algún parámetro no es numérico.
 */
function sumar($num1, $num2) {
    if (!is_numeric($num1) || !is_numeric($num2)) {
        throw new Exception("Los valores a sumar tienen que ser numéricos.");
    }
    return $num1 + $num2;
}

/**
 * EJERCICIO 9B: Divide dividendo entre divisor con validaciones.
 * @param mixed $dividendo
 * @param mixed $divisor
 * @return float|int
 * @throws Exception Si no son numéricos o el divisor es 0.
 */
function dividir($dividendo, $divisor) {
    if (!is_numeric($dividendo) || !is_numeric($divisor) || $divisor == 0) {
        throw new Exception("Los valores para la división deben ser numéricos y el divisor no puede ser cero");
    }
    return $dividendo / $divisor;
}

/**
 * EJERCICIO 9B: Calcula el área de un triángulo.
 * @param mixed $base
 * @param mixed $altura
 * @return float|int
 * @throws Exception Si los parámetros no son numéricos positivos.
 */
function calcularAreaTriangulo($base, $altura) {
    if (!is_numeric($base) || !is_numeric($altura) || $base <= 0 || $altura <= 0) {
        throw new Exception("La base y la altura deben ser valores numéricos positivos");
    }
    return ($base * $altura) / 2;
}
