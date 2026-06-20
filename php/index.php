<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // 1. Limpiar los datos
    $nombre = htmlspecialchars(trim($_POST['nombre']));
    $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
    $mensaje = htmlspecialchars(trim($_POST['mensaje']));

    // 2. Validar
    if (empty($nombre) || empty($email) || empty($mensaje)) {
        die("Error: Todos los campos son obligatorios.");
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Error: Formato de email inválido.");
    }

    // 3. Aquí iría el envío del correo o guardado en base de datos
    echo "¡Gracias, $nombre! Tu mensaje ha sido enviado correctamente.";
} else {
    echo "Acceso no autorizado.";
}
?>