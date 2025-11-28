<?php
include("conexion.php");

$result = $conn->query("SELECT * FROM avisos ORDER BY fecha DESC");
$avisos = [];
while ($row = $result->fetch_assoc()) {
  $avisos[] = $row;
}
echo json_encode($avisos);
$conn->close();
?>
