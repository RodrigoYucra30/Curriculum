// script.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Crear el botón de "Modo Oscuro"
    const header = document.querySelector('header');
    const toggleButton = document.createElement('button');

    toggleButton.textContent = 'Modo Oscuro';
    toggleButton.id = 'theme-toggle';

    // Aplicar estilos básicos al botón (CSS complementario sería mejor)
    toggleButton.style.cssText = 'position: absolute; top: 10px; right: 10px; padding: 8px 15px; border: none; cursor: pointer; background-color: rgba(255,255,255,0.2); color: white; border-radius: 5px;';

    header.appendChild(toggleButton);

    // 2. Lógica para cambiar de tema
    toggleButton.addEventListener('click', () => {
        const body = document.body;
        const main = document.querySelector('main');

        body.classList.toggle('dark-mode');
        main.classList.toggle('dark-mode-main');

        // Actualiza el texto del botón
        const isDarkMode = body.classList.contains('dark-mode');
        toggleButton.textContent = isDarkMode ? 'Modo Claro' : 'Modo Oscuro';
    });
});



