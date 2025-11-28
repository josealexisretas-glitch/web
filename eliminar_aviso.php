<?php
include("conexion.php");

$id = $_GET["id"];
$conn->query("DELETE FROM avisos WHERE id = $id");
header("Location: admin.php");
$conn->close();
?>
