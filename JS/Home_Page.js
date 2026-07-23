document.addEventListener("DOMContentLoaded", () => {
    
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // Accounts for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reservation Button Interactivity
    const reserveBtn = document.getElementById('reserve-btn');
    
    if(reserveBtn) {
        reserveBtn.addEventListener('click', () => {
            alert("Bon Appétit! Our booking system is currently bringing the kitchen to life. Please call us at +33 1 23 45 67 89 to secure your table.");
        });
    }

    // Hamburger Menu Mobile Toggle (Basic setup)
    const hamburger = document.querySelector('.hamburger');
    const navUl = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            if(navUl.style.display === 'flex') {
                navUl.style.display = 'none';
            } else {
                navUl.style.display = 'flex';
                navUl.style.flexDirection = 'column';
                navUl.style.position = 'absolute';
                navUl.style.top = '70px';
                navUl.style.right = '20px';
                navUl.style.backgroundColor = 'var(--linen-beige)';
                navUl.style.padding = '20px';
                navUl.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
        });
    }
});