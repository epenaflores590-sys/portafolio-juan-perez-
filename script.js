document.addEventListener('DOMContentLoaded', function() {

    // Dark Mode Toggle
    const darkToggle = document.getElementById('darkToggle');
    const body = document.body;

    function setDarkMode(isDark) {
        if(isDark) {
            body.classList.add('dark');
            darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            body.classList.remove('dark');
            darkToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
        localStorage.setItem('darkMode', isDark);
    }

    // Auto-detect prefers-color-scheme
    let darkPref = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let savedMode = localStorage.getItem('darkMode');
    if(savedMode === null) {
        setDarkMode(darkPref);
    } else {
        setDarkMode(savedMode === 'true');
    }

    darkToggle.addEventListener('click', () => {
        setDarkMode(!body.classList.contains('dark'));
    });

    // Smooth Scroll
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Contact Form Submit
    document.getElementById('contactForm').addEventListener('submit', function(e){
        e.preventDefault();
        alert("¡Mensaje enviado! 📧");
        this.reset();
    });
});
