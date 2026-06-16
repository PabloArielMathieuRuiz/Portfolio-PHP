<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = htmlspecialchars($_POST['nombre']);
    $email = filter_var($_POST['email'], FILTER_VALIDATE_EMAIL);

    if ($nombre && $email) {
        echo "<h1>Gracias, $nombre. Formulario recibido.</h1>";
    } else {
        echo "<h1>Error en los datos.</h1>";
    }
}
?>