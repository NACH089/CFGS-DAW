<?php

// Comprobamos que los dos parámetros existen.
if (isset($_GET["cadena1"]) && isset($_GET["cadena2"])) {

    // Recogemos las dos cadenas enviadas mediante GET.
    $cadena1 = $_GET["cadena1"];
    $cadena2 = $_GET["cadena2"];

} else {

    // Si falta algún parámetro, mostramos un mensaje de error.
    die("Error: debes proporcionar las dos cadenas.");
}

// Concatenamos las dos cadenas (usando puntos ".").
$concatenacion = $cadena1 . " " . $cadena2;

// Calculamos la longitud de la primera cadena.
$longitud1 = mb_strlen($cadena1);

// Calculamos la longitud de la segunda cadena.
$longitud2 = mb_strlen($cadena2);

// Extraemos los últimos 10 caracteres de la segunda cadena.
$ultimos10 = mb_substr($cadena2, -10);

// Reemplazamos la palabra "pepe" por "Juan".
$reemplazo = str_replace("pepe", "Juan", $cadena2);
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Operaciones con Cadenas</title>

    <!-- Enlace a Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <main class="container mt-4">
        <h1>Operaciones con Cadenas</h1>
        <h3>Cadenas recibidas:</h3>
        <p>
            Cadena 1: <?php echo htmlspecialchars($cadena1); ?><br>
            Cadena 2: <?php echo htmlspecialchars($cadena2); ?>
            <!-- htmlspecialchars() es una función que convierte determinados caracteres especiales de HTML en entidades HTML para que se muestren como texto y no se interpreten como código. -->
        </p>
        <h3>Resultados:</h3>
        <table class="table table-bordered table-striped">
            <thead class="table-dark">
                <tr>
                    <th>Operación</th>
                    <th>Resultado</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td>Concatenación</td>
                    <td><?php echo htmlspecialchars($concatenacion); ?></td>
                </tr>

                <tr>
                    <td>Longitud de cadena 1</td>
                    <td><?php echo $longitud1; ?></td>
                </tr>

                <tr>
                    <td>Longitud de cadena 2</td>
                    <td><?php echo $longitud2; ?></td>
                </tr>

                <tr>
                    <td>Últimos 10 caracteres de cadena 2</td>
                    <td><?php echo htmlspecialchars($ultimos10); ?></td>
                </tr>

                <tr>
                    <td>Reemplazar pepe por Juan</td>
                    <td><?php echo htmlspecialchars($reemplazo); ?></td>
                </tr>
            </tbody>
        </table>

        <a href="index.php" class="btn btn-primary">
            Volver a la página principal
        </a>
    </main>
</body>
</html>