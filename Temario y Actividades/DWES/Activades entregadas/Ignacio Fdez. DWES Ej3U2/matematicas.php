<?php

// Comprobamos que los tres parámetros existen y que son números.
if (isset($_GET["num1"]) && isset($_GET["num2"]) && isset($_GET["num3"]) 
    && is_numeric($_GET["num1"]) && is_numeric($_GET["num2"]) && is_numeric($_GET["num3"])) {
    // $_GET es una variable que permite acceder a los datos recibidos mediante el método GET.
    // isset() comprueba si una variable está definida y no tiene valor null.
    // is_numeric() comprueba si el valor recibido es numérico.
    
    // Recogemos los valores enviados mediante GET.
    $num1 = (float) $_GET["num1"];
    $num2 = (float) $_GET["num2"];
    $num3 = (float) $_GET["num3"];

} else {
    // Si los datos no son correctos, se detiene la ejecución del programa y mostramos el mensaje.
    die("Error: debes proporcionar tres números válidos.");
}
// Calculamos la suma de los tres números.
$suma = $num1 + $num2 + $num3;

// Calculamos el producto de los tres números.
$producto = $num1 * $num2 * $num3;

// Calculamos la media de los tres números.
$media = ($num1 + $num2 + $num3) / 3;

// Obtenemos el número mayor.
$mayor = max($num1, $num2, $num3);

// Obtenemos el número menor.
$menor = min($num1, $num2, $num3);
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Operaciones Matemáticas</title>

    <!-- Enlace a Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>

<body>
    <main class="container mt-4">
        <h1>Operaciones Matemáticas</h1>
        <h3>Números recibidos:</h3>
        <p>
            Número 1: <?php echo $num1; ?><br>
            Número 2: <?php echo $num2; ?><br>
            Número 3: <?php echo $num3; ?>
        </p>
        <h3>Resultados:</h3>
        <table class="table table-bordered table-striped"> <!-- con <table> creamos una tabla en HTML. -->
            <thead class="table-dark"> <!-- <thead> contiene la cabecera de la tabla (columnas operaciones y resultado). -->
                <tr>
                    <th>Operación</th>
                    <th>Resultado</th>
                </tr>
            </thead>
            <tbody> <!-- <tbody> contiene las filas con los resultados de las operaciones. -->
                <tr>
                    <td>Suma</td>
                    <td><?php echo $suma; ?></td> <!-- echo muestra información en HTML, en este caso mostrará el resultado de la suma de los 3 valores. -->
                </tr>

                <tr>
                    <td>Producto</td>
                    <td><?php echo $producto; ?></td>
                </tr>

                <tr>
                    <td>Media</td>
                    <td><?php echo $media; ?></td>
                </tr>

                <tr>
                    <td>Número mayor</td>
                    <td><?php echo $mayor; ?></td>
                </tr>

                <tr>
                    <td>Número menor</td>
                    <td><?php echo $menor; ?></td>
                </tr>
            </tbody>
        </table>
        <a href="index.php" class="btn btn-primary">
            Volver a la página principal
        </a>
    </main>
</body>
</html>