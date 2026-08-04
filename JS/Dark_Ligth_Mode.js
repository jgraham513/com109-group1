document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let targetTheme = 'light';

            if (currentTheme !== 'dark') {
                targetTheme = 'dark';
            }

            //Change theme
            document.documentElement.setAttribute('data-theme', targetTheme);

            //Update LocalStorage
            localStorage.setItem('theme', targetTheme);
        });
    }
});