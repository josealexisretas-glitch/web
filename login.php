<?php
session_start();
include("conexion.php");

$error = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $usuario = trim($_POST['usuario'] ?? '');
    $clave   = trim($_POST['clave'] ?? '');

    $stmt = $conn->prepare("SELECT id, password_hash FROM admins WHERE usuario = ?");
    $stmt->bind_param("s", $usuario);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($row = $res->fetch_assoc()) {
        if (password_verify($clave, $row['password_hash'])) {
            $_SESSION['admin'] = true;
            $_SESSION['admin_id'] = $row['id'];
            $_SESSION['usuario'] = $usuario;
            header("Location: admin.php");
            exit;
        } else {
            $error = "Contraseña incorrecta.";
        }
    } else {
        $error = "El usuario no existe.";
    }

    $stmt->close();
}
$conn->close();
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Login - Panel Administrativo</title>
  <link rel="stylesheet" href="admin.css">
</head>
<body>
  <div class="login-box">
    <h2>Iniciar sesión</h2>
    <?php if ($error): ?>
      <p style="color:red;"><?php echo htmlspecialchars($error); ?></p>
    <?php endif; ?>

    <form method="POST" action="">
      <input type="text" name="usuario" placeholder="Usuario" required autofocus>
      <input type="password" name="clave" placeholder="Contraseña" required>
      <button type="submit">Ingresar</button>
    </form>
  </div>
</body>
</html>
