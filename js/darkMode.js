if (localStorage.getItem('theme') === 'dark-mode') {
    document.body.classList.add('dark-mode');
}

document.addEventListener('click', function (event) {
    if (event.target.closest('.darkMode')) {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark-mode');
            document.getElementById('darkMode').textContent = "Dark mode";
        } else {
            localStorage.setItem('theme', 'light-mode');
            document.getElementById('darkMode').textContent = "Light mode"
        }
    }
});
