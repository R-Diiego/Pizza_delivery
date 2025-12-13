


        document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLink = document.querySelector('.link');
    const navLinksLi = document.querySelectorAll('.link ul li a');
    const themeToggle = document.querySelector('.theme-toggle');

    function updateThemeButton(theme) {
        themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    // Carregar tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);

    // 1. Função principal de alternar o menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLink.classList.toggle('active');
    });

    // 2. Fechar o menu ao clicar em um link
    navLinksLi.forEach(link => {
        link.addEventListener('click', () => {
            if (navLink.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLink.classList.remove('active');
            }
        });
    });

    // 3. Alternar tema dark/light
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton(newTheme);
    });
});
   