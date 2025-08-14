// --- LÓGICA JAVASCRIPT BÁSICA PARA INTERACTIVIDAD ---

// Obtenemos las referencias a los elementos del DOM que vamos a manipular
const loginForm = document.getElementById('loginForm');
const errorModal = document.getElementById('errorModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const screens = document.querySelectorAll('.screen');

// Función para mostrar una pantalla específica y ocultar las demás
function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    const screenToShow = document.getElementById(screenId);
    if (screenToShow) {
        screenToShow.classList.add('active');
    }
}

// 1. Lógica para mostrar el modal de error
// Escuchamos el evento 'submit' del formulario de login
loginForm.addEventListener('submit', function(event) {
    // Prevenimos el comportamiento por defecto del formulario (que es recargar la página)
    event.preventDefault();

    // Simulación de error: Si los campos están vacíos, mostramos el modal.
    // En una aplicación real, aquí se haría una llamada al servidor para validar.
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === '' || password === '') {
        errorModal.style.display = 'flex'; // Mostramos el modal
    } else {
        // Simulación de éxito
        alert('¡Login exitoso! Redirigiendo al panel de tareas...');
        // Aquí se redirigiría a otra página, por ejemplo:
        // window.location.href = '/dashboard.html';
    }
});

// 2. Lógica para cerrar el modal de error
// Al hacer clic en el botón "Entendido"
closeModalBtn.addEventListener('click', function() {
    errorModal.style.display = 'none'; // Ocultamos el modal
});

// También cerramos el modal si el usuario hace clic fuera de él (en el overlay)
errorModal.addEventListener('click', function(event) {
    if (event.target === errorModal) {
        errorModal.style.display = 'none';
    }
});
