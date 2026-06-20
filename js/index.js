document.getElementById('formContacto').addEventListener('submit', function(event) {
    const nombre = document.querySelector('input[name="nombre"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const mensaje = document.querySelector('textarea[name="mensaje"]').value;

    if (nombre.length < 3) {
        alert("El nombre debe tener al menos 3 caracteres.");
        event.preventDefault(); // Detiene el envío
    } else if (!email.includes("@")) {
        alert("Por favor, introduce un correo electrónico válido.");
        event.preventDefault();
    } else if (mensaje.length < 10) {
        alert("Por favor, escribe un mensaje un poco más largo (mínimo 10 caracteres).");
        event.preventDefault();
    }
});