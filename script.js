const themeButton = document.querySelector('.dMode-button');

const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark-mode') {

    document.body.classList.add('dark-mode');

} 

themeButton.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {

        localStorage.setItem('theme', 'dark-mode');

    } else {

        localStorage.setItem('theme', 'light-mode');
    }

});

