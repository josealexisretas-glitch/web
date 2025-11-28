<?php
session_start();


if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== true) {
    header("Location: login.php");
    exit;
}




// Cerrar sesión
if (isset($_GET['logout'])) {
    session_destroy();
    header("Location: login.php");
    exit;
}

// Si no está autenticado, redirigir
if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== true) {
    header("Location: login.php");
    exit;
}

include("conexion.php");
?>
<!DOCTYPE html>
<html lang="es">
    <link rel="stylesheet" href="admin.css">

<head>
  <meta charset="UTF-8">
  <title>Panel Administrativo</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="admin-container">
    <h1>Panel Administrativo</h1>
    <a href="?logout=true">Cerrar sesión</a>

    <h2>Publicar nuevo aviso</h2>
    <form action="agregar_aviso.php" method="POST">
      <input type="text" name="titulo" placeholder="Título del aviso" required><br>
      <textarea name="contenido" placeholder="Contenido del aviso" required></textarea><br>
      <button type="submit">Publicar</button>
    </form>

    <hr>
    <h2>Lista de avisos publicados</h2>
    <?php
    $result = $conn->query("SELECT * FROM avisos ORDER BY fecha DESC");
    while ($fila = $result->fetch_assoc()) {
        echo "<div class='aviso'>";
        echo "<h3>{$fila['titulo']}</h3>";
        echo "<p>{$fila['contenido']}</p>";
        echo "<small>{$fila['fecha']}</small><br>";
        echo "<a href='eliminar_aviso.php?id={$fila['id']}' style='color:red;'>Eliminar</a>";
        echo "</div>";
    }
    ?>
  </div>
</body>
</html>
