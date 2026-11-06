<!-- http://localhost/EntornoServidor/Ej3U2/index.php -->
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ejercicio avanzado PHP</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>

<body>

    <header>
        <h1>Ignacio Fernández Mira</h1>
        <p>2º DAW</p>
        <p>Desarrollo web en entorno servidor</p>
    </header>

    <h1>Ejercicio avanzado PHP</h1>

    <main class="container mt-4"> <!-- class="container" hace que el contenido tenga un ancho adecuado y márgenes laterales y mt-4 significa margin-top.-->
        <!-- Enlace a la página de operaciones matemáticas -->
        <a href="matematicas.php?num1=10&num2=20&num3=30" class="btn btn-primary">
            Operaciones Matemáticas
        </a>

        <!-- Enlace a la página de operaciones con cadenas -->
        <a href="cadena.php?cadena1=Hola&cadena2=pepe está aprendiendo programación en español" class="btn btn-success">
            Operaciones con Cadenas
        </a>

        <!-- Enlace a la página de información del servidor -->
        <a href="infoServidor.php" class="btn btn-secondary">
            Información del servidor
        </a>
    </main>
</body>
</html>
