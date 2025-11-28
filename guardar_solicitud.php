<?php
include("conexion.php");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $documento = $_POST["documento"];

    $sql = "INSERT INTO solicitudes (documento) VALUES ('$documento')";
    if ($conn->query($sql) === TRUE) {
        echo "OK";
    } else {
        echo "Error: " . $conn->error;
    }
    $conn->close();
}
?>
