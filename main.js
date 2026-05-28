function toggleMenu() {
        const nav = document.querySelector('nav');
        const burger = document.getElementById('burger');
        nav.classList.toggle('open');
        burger.classList.toggle('open');
    }