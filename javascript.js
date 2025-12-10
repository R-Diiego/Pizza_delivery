


        document.addEventListener('DOMContentLoaded', () => {
            const hamburger = document.querySelector('.hamburger');
            const navLink = document.querySelector('.link');
            const navLinksLi = document.querySelectorAll('.link ul li a');

            // 1. Função principal de alternar o menu
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navLink.classList.toggle('active');
            });

            // 2. Fechar o menu ao clicar em um link
            navLinksLi.forEach(link => {
                link.addEventListener('click', () => {
                    // Se o menu estiver aberto, remove as classes para fechar
                    if (navLink.classList.contains('active')) {
                        hamburger.classList.remove('active');
                        navLink.classList.remove('active');
                    }
                });
            });
        });
   