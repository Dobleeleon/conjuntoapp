// ================================================
// CONJUNTOAPP - FUNCIONES GLOBALES
// ================================================

let toastInstance = null;

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    const toastEl = document.getElementById('liveToast');
    if (toastEl) {
        toastInstance = new bootstrap.Toast(toastEl, {
            autohide: true,
            delay: 1800
        });
    }
    showToast('🏠 Bienvenido a ConjuntoApp');
});

// Mostrar notificaciones tipo toast
function showToast(message) {
    // Toast deshabilitado - no hace nada
    console.log("Notificación deshabilitada:", message);
}

// Navegacion entre paginas
function navigateTo(page) {
    window.location.href = page;
}

// Para el sidebar del admin
function setActiveLink(element) {
    document.querySelectorAll('.nav-link').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');
}

// Toggle sidebar en móvil
function toggleSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    if (sidebar) {
        sidebar.classList.toggle('show');
    }
}