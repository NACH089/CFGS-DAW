<?php
// Selección de pestaña activa mediante parámetro GET (por defecto Ejercicio 1)
$tab = isset($_GET['tab']) ? (int)$_GET['tab'] : 1;
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ejercicios UT3_1 Estructuras de Control - 2º DAW</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f4f4f9; }
        h1 { color: #333; }
        .nav-tabs { display: flex; border-bottom: 2px solid #ccc; list-style-type: none; padding: 0; margin-bottom: 20px; }
        .nav-tabs li { margin-right: 5px; }
        .nav-tabs a { display: block; padding: 10px 15px; text-decoration: none; color: #007bff; background: #e9ecef; border: 1px solid #ccc; border-bottom: none; border-radius: 4px 4px 0 0; }
        .nav-tabs a.active { background: #fff; color: #495057; border-bottom: 2px solid #fff; margin-bottom: -2px; font-weight: bold; }
        .tab-content { background: #fff; padding: 20px; border: 1px solid #ccc; border-radius: 4px; }
        table { border-collapse: collapse; margin-top: 10px; }
        td, th { border: 1px solid #333; padding: 8px; text-align: center; }
        .fruit-list { font-size: 2rem; margin: 10px 0; }
    </style>
</head>
<body>

    <h1>Ejercicios UT3_1 Estructuras de control - 2ºDAW</h1>

    <!-- Pestañas (Tabs) para la navegación entre ejercicios -->
    <ul class="nav-tabs">
        <?php for ($i = 1; $i <= 8; $i++): ?>
            <li><a href="?tab=<?= $i ?>" class="<?= $tab === $i ? 'active' : '' ?>">Ejercicio <?= $i ?></a></li>
        <?php endfor; ?>
    </ul>

    <div class="tab-content">
        <?php switch ($tab): 
            case 1: ?>
                <!-- EJERCICIO 1: Simulación de lanzamiento de moneda -->
                <h2>Ejercicio 1: Lanzamiento de Moneda (Opcional)</h2>
                <?php
                    $moneda = rand(0, 1); // 0 = Cara, 1 = Cruz
                    $resultado = ($moneda === 0) ? "Cara" : "Cruz";
                    $simbolo = ($moneda === 0) ? "🪙 (Cara)" : "❌ (Cruz)";
                ?>
                <p><strong>Resultado del lanzamiento:</strong> <?= $resultado ?></p>
                <p style="font-size: 3rem;"><?= $simbolo ?></p>
                <p><em>(Refresca la página para lanzar de nuevo)</em></p>
            <?php break;

            case 2: ?>
                <!-- EJERCICIO 2: Adivinar la nota del curso -->
                <h2>Ejercicio 2: Adivinar Nota (Opcional)</h2>
                <?php
                    $nota = rand(1, 10);
                    if ($nota < 5) {
                        $calificacion = "Insuficiente";
                    } elseif ($nota < 6) {
                        $calificacion = "Suficiente";
                    } elseif ($nota < 7) {
                        $calificacion = "Bien";
                    } elseif ($nota < 9) {
                        $calificacion = "Notable";
                    } else {
                        $calificacion = "Sobresaliente";
                    }
                ?>
                <p>Nota obtenida: <strong><?= $nota ?></strong></p>
                <p>Calificación estimada: <strong><?= $calificacion ?></strong></p>
            <?php break;

            case 3: ?>
                <!-- EJERCICIO 3: Comparar tres números positivos -->
                <h2>Ejercicio 3: Comprobar Números Iguales (Opcional)</h2>
                <?php
                    $n1 = rand(0, 10);
                    $n2 = rand(0, 10);
                    $n3 = rand(0, 10);
                    echo "<p>Números generados: $n1, $n2, $n3</p>";

                    if ($n1 === $n2 && $n2 === $n3) {
                        echo "<p>Hay tres números iguales a $n1.</p>";
                    } elseif ($n1 === $n2 || $n1 === $n3) {
                        echo "<p>Hay dos números iguales a $n1.</p>";
                    } elseif ($n2 === $n3) {
                        echo "<p>Hay dos números iguales a $n2.</p>";
                    } else {
                        echo "<p>No hay números iguales.</p>";
                    }
                ?>
            <?php break;

            case 4: ?>
                <!-- EJERCICIO 4: Suma de pares anteriores -->
                <h2>Ejercicio 4: Suma de Números Pares Anteriores (Opcional)</h2>
                <form method="post" action="?tab=4">
                    <label for="numero">Introduce un número:</label>
                    <input type="number" id="numero" name="numero" min="1" required value="<?= isset($_POST['numero']) ? htmlspecialchars($_POST['numero']) : '' ?>">
                    <button type="submit">Calcular</button>
                </form>
                <?php
                    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['numero'])) {
                        $num = (int)$_POST['numero'];
                        $suma = 0;
                        for ($i = 2; $i < $num; $i += 2) {
                            $suma += $i;
                        }
                        echo "<p>La suma de los números pares anteriores a $num es: <strong>$suma</strong></p>";
                        echo '<p><a href="?tab=4">Volver al formulario</a></p>';
                    }
                ?>
            <?php break;

            case 5: ?>
                <!-- EJERCICIO 5: Tabla UNICODE (0 a 50000) -->
                <h2>Ejercicio 5: Tabla UNICODE del 0 al 50000 (Opcional)</h2>
                <p>Se muestran los primeros caracteres del rango especificado:</p>
                <div style="max-height: 400px; overflow-y: scroll; border: 1px solid #ccc; padding: 10px;">
                    <table>
                        <thead>
                            <tr><th>Código</th><th>Carácter</th></tr>
                        </thead>
                        <tbody>
                            <?php 
                            // Muestra de 0 a 50000 en formato entidad HTML &#número;
                            for ($i = 0; $i <= 50000; $i++): ?>
                                <tr>
                                    <td><?= $i ?></td>
                                    <td>&#<?= $i ?>;</td>
                                </tr>
                            <?php endfor; ?>
                        </tbody>
                    </table>
                </div>
            <?php break;

            case 6: ?>
                <!-- EJERCICIO 6: Tabla de multiplicar aleatoria -->
                <h2>Ejercicio 6: Tabla de Multiplicar (Opcional)</h2>
                <?php
                    $numAleatorio = rand(1, 10);
                    echo "<h3>Tabla del $numAleatorio</h3>";
                    echo "<table>";
                    for ($i = 1; $i <= 10; $i++) {
                        $res = $numAleatorio * $i;
                        echo "<tr><td>$numAleatorio x $i</td><td>=</td><td><strong>$res</strong></td></tr>";
                    }
                    echo "</table>";
                ?>
            <?php break;

            case 7: ?>
                <!-- EJERCICIO 7: Busca la fruta (Obligatorio) -->
                <h2>Ejercicio 7: Busca la Fruta (Obligatorio)</h2>
                <?php
                    $totalFrutas = rand(7, 20);
                    $coleccion = [];
                    for ($i = 0; $i < $totalFrutas; $i++) {
                        // Rango Unicode de frutas: 127815 a 127827
                        $coleccion[] = rand(127815, 127827);
                    }

                    // Fruta seleccionada al azar para buscar en la colección
                    $frutaBuscada = $coleccion[array_rand($coleccion)];
                    $conteo = 0;
                    foreach ($coleccion as $f) {
                        if ($f === $frutaBuscada) {
                            $conteo++;
                        }
                    }
                ?>
                <p><strong><?= $totalFrutas ?> frutas generadas:</strong></p>
                <div class="fruit-list">
                    <?php foreach ($coleccion as $f): ?>
                        &#<?= $f ?>; 
                    <?php endforeach; ?>
                </div>
                <h3>Resultado</h3>
                <p class="fruit-list">La fruta &#<?= $frutaBuscada ?>; está <strong><?= $conteo ?></strong> <?= ($conteo === 1) ? 'vez' : 'veces' ?> en la lista.</p>
            <?php break;

            case 8: ?>
                <!-- EJERCICIO 8: Tablas 10x10 (Obligatorio) -->
                <h2>Ejercicio 8: Tablas de Números y Emoticonos (Obligatorio)</h2>
                
                <h3>Apartado 1: Tabla del 1 al 100</h3>
                <table>
                    <?php for ($r = 0; $r < 10; $r++): ?>
                        <tr>
                            <?php for ($c = 1; $c <= 10; $c++): ?>
                                <td><?= ($r * 10) + $c ?></td>
                            <?php endfor; ?>
                        </tr>
                    <?php endfor; ?>
                </table>

                <h3>Apartado 2: Tabla de Emoticonos Aleatorios</h3>
                <?php
                    $emojis = ;
                ?>
                <table>
                    <?php for ($r = 0; $r < 10; $r++): ?>
                        <tr>
                            <?php for ($c = 0; $c < 10; $c++): ?>
                                <td style="font-size: 1.5rem;">&#<?= $emojis[array_rand($emojis)] ?>;</td>
                            <?php endfor; ?>
                        </tr>
                    <?php endfor; ?>
                </table>
            <?php break;

        endswitch; ?>
    </div>

</body>
</html>
