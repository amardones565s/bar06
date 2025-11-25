<?php
header('Content-Type: application/json; charset=utf-8');
error_reporting(E_ALL);
ini_set('display_errors', 1);

$conexion = new mysqli("localhost", "root", "", "bar");

if ($conexion->connect_error) {
    die(json_encode(["error" => "Error de conexión: " . $conexion->connect_error]));
}

$sql = "SELECT NombreProducto, DescripcionProducto, PrecioProducto
        FROM producto
        WHERE TipoProductoID = 5";

$resultado = $conexion->query($sql);

$bocadillos = [];

if ($resultado && $resultado->num_rows > 0) {
    while ($fila = $resultado->fetch_assoc()) {
        $bocadillos[] = $fila;
    }
}

echo json_encode($bocadillos, JSON_UNESCAPED_UNICODE);
$conexion->close();
?>
