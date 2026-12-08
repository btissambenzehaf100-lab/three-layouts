const themeButton = document.querySelector('.dMode-button');

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});