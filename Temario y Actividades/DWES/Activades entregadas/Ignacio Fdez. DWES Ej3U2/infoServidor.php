<?php

// $_SERVER, es una variable que contiene información sobre el servidor y el entorno de ejecución.

// Con SERVER_NAME obtenemos el nombre del servidor.
$nombreServidor = $_SERVER["SERVER_NAME"];

// Con SERVER_SOFTWARE obtenemos el software del servidor.
$softwareServidor = $_SERVER["SERVER_SOFTWARE"];

// Con $versionPHP = PHP_VERSION obtenemos la versión de PHP.
$versionPHP = PHP_VERSION;

?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Información del servidor</title>
    <!-- Enlace a Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <main class="container mt-4">
        <h1>Información del servidor</h1>
        <table class="table table-bordered table-striped">
            <thead class="table-dark">
                <tr>
                    <th>Información</th>
                    <th>Valor</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td>Nombre del servidor</td>
                    <td><?php echo htmlspecialchars($nombreServidor); ?></td>
                </tr>

                <tr>
                    <td>Software del servidor</td>
                    <td><?php echo htmlspecialchars($softwareServidor); ?></td>
                </tr>

                <tr>
                    <td>Versión de PHP</td>
                    <td><?php echo htmlspecialchars($versionPHP); ?></td>
                </tr>
            </tbody>
        </table>
        <a href="index.php" class="btn btn-primary">
            Volver a la página principal
        </a>
    </main>
</body>
</html>