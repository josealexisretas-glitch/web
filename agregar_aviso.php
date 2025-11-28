<?php
include("conexion.php");

$titulo = $_POST["titulo"];
$contenido = $_POST["contenido"];

$sql = "INSERT INTO avisos (titulo, contenido) VALUES ('$titulo', '$contenido')";
if ($conn->query($sql) === TRUE) {
  header("Location: admin.php");
} else {
  echo "Error: " . $conn->error;
}
$conn->close();
?>
