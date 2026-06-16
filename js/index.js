// 1. Validación de formulario y SweetAlert
document.getElementById('formContacto').addEventListener('submit', function(e) {
    const nombre = document.getElementById('nombre').value;
    
    if(nombre.length < 3) {
        e.preventDefault(); // Evita el envío
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'El nombre es muy corto'
        });
    }
});

// 2. Gestión de eventos: Efecto al pasar el ratón por los proyectos
const proyectos = document.querySelectorAll('.proyecto');
proyectos.forEach(p => {
    p.addEventListener('mouseover', () => p.style.transform = 'scale(1.03)');
    p.addEventListener('mouseout', () => p.style.transform = 'scale(1)');
});