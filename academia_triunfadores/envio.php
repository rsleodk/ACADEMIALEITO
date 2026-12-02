<?php
$host = 'localhost';
$usuario = 'root';
$password = '';
$db = 'academia';

$con = mysqli_connect($host, $usuario, $password, $db)
    or die('Problemas al conectar: ' . mysqli_connect_error());

// Trabajando con las variables
$nombres = $_POST['nombres'] ?? '';
$direccion = $_POST['direccion'] ?? '';
$correo = $_POST['correo'] ?? '';
$comentarios = $_POST['comentarios'] ?? '';
$sql = 'INSERT INTO datos (nombres, direccion, correo, comentarios) VALUES (?, ?, ?, ?)';
$consulta = mysqli_prepare($con, $sql);

if (!$consulta) {
    die('Problemas al preparar la consulta: ' . mysqli_error($con));
}

mysqli_stmt_bind_param($consulta, 'ssss', $nombres, $direccion, $correo, $comentarios);
$ejecutar = mysqli_stmt_execute($consulta);

// Usamos las condiciones
if (!$ejecutar) {
    echo "<script>alert('Problemas al enviar los datos'); window.location.href = 'contactos.html';</script>";
} else {
    echo "<script>alert('Datos enviados correctamente'); window.location.href = 'contactos.html';</script>";
}

mysqli_stmt_close($consulta);
mysqli_close($con);
?>
