document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.screen');
    const walletButton = document.querySelector('.wallet-button'); // Botón de la cabecera

    function showScreen(screenId) {
        // Ocultar todas las pantallas
        screens.forEach(screen => {
            screen.classList.remove('active');
        });

        // Desactivar todos los iconos de navegación
        navItems.forEach(item => {
            item.classList.remove('active');
        });

        // Mostrar la pantalla objetivo
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }

        // Activar el icono de navegación correspondiente
        const activeNavItem = document.querySelector(`.nav-item[href="#${screenId}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
    }

    // Manejador de clics para la navegación inferior
    navItems.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault(); // Evitar que el enlace cambie la URL
            const targetScreenId = item.getAttribute('href').substring(1); // Obtener el ID (ej: "home-screen")
            showScreen(targetScreenId);
        });
    });

    // Manejador de clics para el botón "Wallet" en la cabecera
    walletButton.addEventListener('click', (event) => {
        event.preventDefault();
        showScreen('wallet-screen'); // Mostrar la pantalla de la wallet
    });

    // Asegurarse de que la pantalla 'home' se muestre al cargar
    showScreen('home-screen');
});