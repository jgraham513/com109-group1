document.addEventListener("DOMContentLoaded", () => {
    // Reservation Button Interactivity
    const reserveBtn = document.getElementById('reserve-btn');
    
    if(reserveBtn) {
        reserveBtn.addEventListener('click', () => {
            window.location.href = 'Reservations.html';});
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

$(document).ready(function() {
    // 1. Get the current page (e.g., "Menu.html")
    let currentPage = window.location.pathname.split("/").pop();
    
    // Fallback if the user is just on the root directory
    if (currentPage === "") {
        currentPage = "Home.html"; 
    }

    // 2. Automatically add the "active" class to the correct link
    $('.nav-links a').each(function() {
        if ($(this).attr('href') === currentPage) {
            $(this).addClass('active');
        }
    });

    // 3. Setup the Sliding Indicator
    const $indicator = $('.nav-indicator');
    const $activeLink = $('.nav-links a.active');

    // Function to calculate width and position, then move the indicator
    function moveIndicator($element) {
        if ($element.length) {
            const width = $element.outerWidth();
            // Get position relative to the .main-nav container
            const leftPosition = $element.position().left; 

            $indicator.css({
                'width': width + 'px',
                'transform': 'translateX(' + leftPosition + 'px)'
            });
        } else {
            // If no active link is found, hide the indicator
            $indicator.css('width', '0');
        }
    }

    // Set initial position on load
    moveIndicator($activeLink);

    // 4. Dynamic Event Handling for Hover Effects
    $('.nav-links li').mouseenter(function() {
        // Slide to the hovered link
        moveIndicator($(this).find('a'));
    });

    $('.main-nav').mouseleave(function() {
        // Snap back to the active page when the mouse leaves the navigation area entirely
        moveIndicator($activeLink);
    });
});