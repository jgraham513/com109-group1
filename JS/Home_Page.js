document.addEventListener("DOMContentLoaded", () => {
    // Reservation Button Interactivity
    const reserveBtn = document.getElementById('reserve-btn');
    const reserveBtnReadMore = document.getElementById('read-more-btn');
    const reserveBtnPurchaseVouchers = document.getElementById('purchase-vouchers-btn');
    
    if(reserveBtn) {
        reserveBtn.addEventListener('click', () => {
            window.location.href = 'Reservations.html';});
    }

    if(reserveBtnReadMore) {
        reserveBtnReadMore.addEventListener('click', () => {
            window.location.href = 'Reservations.html';});
    }
    
    if(reserveBtnPurchaseVouchers) {
        reserveBtnPurchaseVouchers.addEventListener('click', () => {
            window.location.href = 'Gift_Vouchers.html';});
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

$(document).ready(function() {
    // --- Local Storage Data Retrieval ---
    const dashboardSection = document.getElementById('reservation-display-section');
    
    // 1. Retrieve the JSON string from local storage
    const rawData = localStorage.getItem('reservationData');

    if (rawData && dashboardSection) {
        try {
            // 2. Parse the JSON string back into a usable JavaScript object    
            const parsedData = JSON.parse(rawData);

            // 3. Safely inject the specific values ONLY if the HTML element exists
            const emailSpan = document.getElementById('display-email');
            if (emailSpan) emailSpan.textContent = parsedData.email;

            const guestsSpan = document.getElementById('display-guests');
            if (guestsSpan) guestsSpan.textContent = new String(parsedData.numPeople + " People");

            const dateSpan = document.getElementById('display-date');
            if (dateSpan) dateSpan.textContent = new Date(parsedData.date).toLocaleDateString(undefined, { day: 'numeric', weekday: 'long', year: 'numeric', month: 'long' });

            // This pulls your time data in!
            const timeSpan = document.getElementById('display-time');
            if (timeSpan) timeSpan.textContent = parsedData.time;

            // 4. Remove the 'hidden' class to reveal the populated section
            dashboardSection.classList.remove('hidden');
        } catch (error) {
            console.error("Error parsing the reservation JSON:", error);
        }
    }
});