document.addEventListener('DOMContentLoaded', () => {
     console.log("JS is loaded!");
     console.log("direct connections is working");
    const toggle = document.getElementById('darkModeToggle');

    if (!toggle) return;

    // Load saved theme preference
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggle.checked = true;
    }

    toggle.addEventListener('change', () => {
        if (toggle.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    });
});
