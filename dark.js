document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('toogleTheme');
    
    function toggleTheme() {
        document.body.classList.toggle('theme');
        
        if (document.body.classList.contains('theme')) {
            themeToggle.innerHTML = 'light';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = 'dark';
            localStorage.setItem('theme', 'light');
        }
    }
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('theme');
        themeToggle.innerHTML = 'light';
    } else {
        themeToggle.innerHTML = 'dark';
    }
    
    themeToggle.addEventListener('click', toggleTheme);
});