<?php
declare(strict_types=1);

/* --------------------------------------------------------------------------
   Funciones auxiliares para mostrar los resultados de forma segura.
   -------------------------------------------------------------------------- */
function e($valor): string
{
    return htmlspecialchars((string) $valor, ENT_QUOTES, 'UTF-8');
}

function mostrarValores(array $valores): void
{
    echo '<div class="d-flex flex-wrap gap-2">';
    foreach ($valores as $valor) {
        echo '<span class="badge text-bg-primary fs-6">' . e($valor) . '</span>';
    }
    echo '</div>';
}

function mostrarAsociativo(array $datos): void
{
    echo '<ul class="list-group list-group-flush">';
    foreach ($datos as $clave => $valor) {
        echo '<li class="list-group-item d-flex justify-content-between align-items-center">';
        echo '<span>' . e($clave) . '</span>';
        echo '<span class="badge text-bg-primary">' . e($valor) . '</span>';
        echo '</li>';
    }
    echo '</ul>';
}

/* --------------------------------------------------------------------------
   EJERCICIO 1: array de 10 elementos aleatorios entre 1 y 30.
   -------------------------------------------------------------------------- */
$aleatorios = [];
for ($i = 0; $i < 10; $i++) {
    $aleatorios[] = random_int(1, 30);
}

/* --------------------------------------------------------------------------
   EJERCICIO 2: media, máximos, mínimos, copia ordenada y eliminación.
   -------------------------------------------------------------------------- */
$array = [];
for ($i = 0; $i < 10; $i++) {
    $array[] = random_int(1, 30);
}

$media = array_sum($array) / count($array);

$arrayDescendente = $array;
rsort($arrayDescendente);
$tresMaximos = array_slice($arrayDescendente, 0, 3);

$arrayAscendente = $array;
sort($arrayAscendente);
$tresMinimos = array_slice($arrayAscendente, 0, 3);

$arrayCopiado = $array;
sort($arrayCopiado);
$arrayCopiadoOrdenado = $arrayCopiado;
array_splice($arrayCopiado, 1, 1);

/* --------------------------------------------------------------------------
   EJERCICIO 3: array multidimensional de países y ciudades.
   -------------------------------------------------------------------------- */
$paises = [
    'España'  => ['Almería', 'Talavera de la Reina', 'Murcia'],
    'Francia' => ['Marsella', 'París', 'Lyon'],
    'Cuba'    => ['La Habana', 'Cienfuegos', 'Santiago de Cuba'],
];

/* --------------------------------------------------------------------------
   EJERCICIO 4: ordenaciones de un array asociativo.
   -------------------------------------------------------------------------- */
$personas = [
    'Antonio' => '31',
    'Maria'   => '28',
    'Juan'    => '29',
    'Pepe'    => '27',
];

$porValorAscendente = $personas;
asort($porValorAscendente);

$porClaveAscendente = $personas;
ksort($porClaveAscendente);

$porValorDescendente = $personas;
arsort($porValorDescendente);

$porClaveDescendente = $personas;
krsort($porClaveDescendente);

/* --------------------------------------------------------------------------
   EJERCICIO 5: capitales ordenadas por clave y convertidas a mayúsculas.
   -------------------------------------------------------------------------- */
$capitales = [
    'Italy'          => 'Rome',
    'Luxembourg'     => 'Luxembourg',
    'Belgium'        => 'Brussels',
    'Denmark'        => 'Copenhagen',
    'Finland'        => 'Helsinki',
    'France'         => 'Paris',
    'Slovakia'       => 'Bratislava',
    'Slovenia'       => 'Ljubljana',
    'Germany'        => 'Berlin',
    'Greece'         => 'Athens',
    'Ireland'        => 'Dublin',
    'Netherlands'    => 'Amsterdam',
    'Portugal'       => 'Lisbon',
    'Spain'          => 'Madrid',
    'Sweden'         => 'Stockholm',
    'United Kingdom' => 'London',
    'Cyprus'         => 'Nicosia',
    'Lithuania'      => 'Vilnius',
    'Czech Republic' => 'Prague',
    'Estonia'        => 'Tallin',
    'Hungary'        => 'Budapest',
    'Latvia'         => 'Riga',
    'Malta'          => 'Valetta',
    'Austria'        => 'Vienna',
    'Poland'         => 'Warsaw',
];

ksort($capitales);
$capitalesMayusculas = array_change_key_case($capitales, CASE_UPPER);
$capitalesMayusculas = array_map('strtoupper', $capitalesMayusculas);

/* --------------------------------------------------------------------------
   EJERCICIO 6: el array anterior convertido a JSON.
   -------------------------------------------------------------------------- */
$capitalesJson = json_encode($capitales, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

/* --------------------------------------------------------------------------
   EJERCICIO 7: 50 números aleatorios y sustitución de los menores que 5.
   -------------------------------------------------------------------------- */
$numeros50 = [];
for ($i = 0; $i < 50; $i++) {
    $numeros50[] = random_int(1, 10);
}

$numeros50Sustituidos = $numeros50;
foreach ($numeros50Sustituidos as &$numero) {
    if ($numero < 5) {
        $numero = 'suspenso';
    }
}
unset($numero);

/* --------------------------------------------------------------------------
   EJERCICIO 8: suma de pares e impares de 10 números aleatorios.
   -------------------------------------------------------------------------- */
$numeros = [];
for ($i = 0; $i < 10; $i++) {
    $numeros[] = random_int(1, 100);
}

$sumaPares = 0;
$sumaImpares = 0;
foreach ($numeros as $numero) {
    if ($numero % 2 === 0) {
        $sumaPares += $numero;
    } else {
        $sumaImpares += $numero;
    }
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ejercicios UT3_2 - Arrays</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        .tab-pane {
            padding-top: 1.5rem;
        }

        .resultado {
            background-color: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: .5rem;
            padding: 1rem;
        }

        pre {
            margin-bottom: 0;
        }
    </style>
</head>

<body class="bg-light">
    <header class="bg-dark text-white py-4 mb-4">
        <div class="container">
            <h1 class="h3 mb-1">Ignacio Fernández Mira</h1>
            <p class="mb-0">2º DAW · Desarrollo web en entorno servidor</p>
        </div>
    </header>

    <main class="container pb-5">
        <h2 class="h4 mb-3">Ejercicios UT3_2: Arrays</h2>

        <ul class="nav nav-tabs flex-nowrap overflow-auto" id="ejerciciosTab" role="tablist">
            <li class="nav-item" role="presentation">
                <button class="nav-link active" id="ej1-tab" data-bs-toggle="tab" data-bs-target="#ej1"
                    type="button" role="tab" aria-controls="ej1" aria-selected="true">Ejercicio 1</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="ej2-tab" data-bs-toggle="tab" data-bs-target="#ej2"
                    type="button" role="tab" aria-controls="ej2" aria-selected="false">Ejercicio 2</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="ej3-tab" data-bs-toggle="tab" data-bs-target="#ej3"
                    type="button" role="tab" aria-controls="ej3" aria-selected="false">Ejercicio 3</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="ej4-tab" data-bs-toggle="tab" data-bs-target="#ej4"
                    type="button" role="tab" aria-controls="ej4" aria-selected="false">Ejercicio 4</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="ej5-tab" data-bs-toggle="tab" data-bs-target="#ej5"
                    type="button" role="tab" aria-controls="ej5" aria-selected="false">Ejercicio 5</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="ej6-tab" data-bs-toggle="tab" data-bs-target="#ej6"
                    type="button" role="tab" aria-controls="ej6" aria-selected="false">Ejercicio 6</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="ej7-tab" data-bs-toggle="tab" data-bs-target="#ej7"
                    type="button" role="tab" aria-controls="ej7" aria-selected="false">Ejercicio 7</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="ej8-tab" data-bs-toggle="tab" data-bs-target="#ej8"
                    type="button" role="tab" aria-controls="ej8" aria-selected="false">Ejercicio 8</button>
            </li>
        </ul>

        <div class="tab-content" id="ejerciciosTabContent">
            <!-- EJERCICIO 1 -->
            <div class="tab-pane fade show active" id="ej1" role="tabpanel" aria-labelledby="ej1-tab" tabindex="0">
                <h3 class="h5">Ejercicio 1 <span class="badge text-bg-secondary">Opcional</span></h3>
                <p>Array de 10 elementos con valores aleatorios entre 1 y 30:</p>
                <?php mostrarValores($aleatorios); ?>
            </div>

            <!-- EJERCICIO 2 -->
            <div class="tab-pane fade" id="ej2" role="tabpanel" aria-labelledby="ej2-tab" tabindex="0">
                <h3 class="h5">Ejercicio 2 <span class="badge text-bg-secondary">Opcional</span></h3>

                <p class="mb-2"><strong>Array original:</strong></p>
                <?php mostrarValores($array); ?>

                <div class="row g-3 mt-1">
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <h4 class="h6 text-muted">Valor medio</h4>
                                <p class="display-6 mb-0"><?= e(number_format($media, 2, ',', '.')) ?></p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <h4 class="h6 text-muted">3 valores máximos</h4>
                                <p class="mb-0"><?= e(implode(', ', $tresMaximos)) ?></p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <h4 class="h6 text-muted">3 valores mínimos</h4>
                                <p class="mb-0"><?= e(implode(', ', $tresMinimos)) ?></p>
                            </div>
                        </div>
                    </div>
                </div>

                <hr class="my-4">

                <p class="mb-2"><strong>Copia ordenada con <code>sort()</code>:</strong></p>
                <?php mostrarValores($arrayCopiadoOrdenado); ?>

                <p class="mt-4 mb-2"><strong>Copia ordenada sin el segundo elemento:</strong></p>
                <?php mostrarValores($arrayCopiado); ?>
            </div>

            <!-- EJERCICIO 3 -->
            <div class="tab-pane fade" id="ej3" role="tabpanel" aria-labelledby="ej3-tab" tabindex="0">
                <h3 class="h5">Ejercicio 3 <span class="badge text-bg-secondary">Opcional</span></h3>
                <p>Array multidimensional de países y sus ciudades:</p>

                <div class="resultado">
                    <?php foreach ($paises as $pais => $ciudades): ?>
                        <p class="mb-2">
                            <strong><?= e($pais) ?>:</strong>
                            <?= e(implode(', ', $ciudades)) ?>
                        </p>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- EJERCICIO 4 -->
            <div class="tab-pane fade" id="ej4" role="tabpanel" aria-labelledby="ej4-tab" tabindex="0">
                <h3 class="h5">Ejercicio 4 <span class="badge text-bg-secondary">Opcional</span></h3>
                <p>Array asociativo original:</p>

                <div class="resultado mb-4">
                    <?php mostrarAsociativo($personas); ?>
                </div>

                <div class="row g-4">
                    <div class="col-md-6">
                        <div class="card h-100">
                            <div class="card-header">Orden ascendente por valor (<code>asort</code>)</div>
                            <div class="card-body p-0">
                                <?php mostrarAsociativo($porValorAscendente); ?>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="card h-100">
                            <div class="card-header">Orden ascendente por clave (<code>ksort</code>)</div>
                            <div class="card-body p-0">
                                <?php mostrarAsociativo($porClaveAscendente); ?>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="card h-100">
                            <div class="card-header">Orden descendente por valor (<code>arsort</code>)</div>
                            <div class="card-body p-0">
                                <?php mostrarAsociativo($porValorDescendente); ?>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="card h-100">
                            <div class="card-header">Orden descendente por clave (<code>krsort</code>)</div>
                            <div class="card-body p-0">
                                <?php mostrarAsociativo($porClaveDescendente); ?>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- EJERCICIO 5 -->
            <div class="tab-pane fade" id="ej5" role="tabpanel" aria-labelledby="ej5-tab" tabindex="0">
                <h3 class="h5">Ejercicio 5 <span class="badge text-bg-secondary">Opcional</span></h3>
                <p>Capitales ordenadas por clave y mostradas en mayúsculas:</p>

                <ul class="list-group">
                    <?php foreach ($capitalesMayusculas as $pais => $capital): ?>
                        <li class="list-group-item">
                            La capital de <strong><?= e($pais) ?></strong> es <strong><?= e($capital) ?></strong>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </div>

            <!-- EJERCICIO 6 -->
            <div class="tab-pane fade" id="ej6" role="tabpanel" aria-labelledby="ej6-tab" tabindex="0">
                <h3 class="h5">Ejercicio 6 <span class="badge text-bg-secondary">Opcional</span></h3>
                <p>Resultado de convertir el array de capitales a JSON con <code>json_encode()</code>:</p>

                <pre class="resultado"><code><?= e($capitalesJson) ?></code></pre>
            </div>

            <!-- EJERCICIO 7 -->
            <div class="tab-pane fade" id="ej7" role="tabpanel" aria-labelledby="ej7-tab" tabindex="0">
                <h3 class="h5">Ejercicio 7 <span class="badge text-bg-success">Obligatorio</span></h3>

                <p class="mb-2"><strong>Array original de 50 números aleatorios entre 1 y 10:</strong></p>
                <?php mostrarValores($numeros50); ?>

                <p class="mt-4 mb-2"><strong>Array con los valores menores que 5 sustituidos por
                        «suspenso»:</strong></p>
                <?php mostrarValores($numeros50Sustituidos); ?>
            </div>

            <!-- EJERCICIO 8 -->
            <div class="tab-pane fade" id="ej8" role="tabpanel" aria-labelledby="ej8-tab" tabindex="0">
                <h3 class="h5">Ejercicio 8 <span class="badge text-bg-success">Obligatorio</span></h3>

                <p class="mb-2"><strong>Números generados aleatoriamente:</strong></p>
                <?php mostrarValores($numeros); ?>

                <table class="table table-bordered table-striped align-middle w-auto mt-4">
                    <thead class="table-dark">
                        <tr>
                            <th scope="col">Tipo</th>
                            <th scope="col">Suma</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Pares</td>
                            <td><?= e($sumaPares) ?></td>
                        </tr>
                        <tr>
                            <td>Impares</td>
                            <td><?= e($sumaImpares) ?></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </main>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        const hash = window.location.hash;
        if (hash) {
            const trigger = document.querySelector('[data-bs-target="' + hash + '"]');
            if (trigger) {
                bootstrap.Tab.getOrCreateInstance(trigger).show();
            }
        }
    </script>
</body>

</html>
