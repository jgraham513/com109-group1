document.addEventListener("DOMContentLoaded", () => {
    // Reservation Button Interactivity
    const reserveBtn = document.getElementById('reserve-btn');
    const reserveBtnReadMore = document.getElementById('read-more-btn');
    const reserveBtnPurchaseVouchers = document.getElementById('purchase-vouchers-btn');

    if (reserveBtn) {
        reserveBtn.addEventListener('click', () => {
            window.location.href = 'Reservations.html';
        });
    }

    if (reserveBtnReadMore) {
        reserveBtnReadMore.addEventListener('click', () => {
            window.location.href = 'About_Us.html';
        });
    }

    if (reserveBtnPurchaseVouchers) {
        reserveBtnPurchaseVouchers.addEventListener('click', () => {
            window.location.href = 'Gift_Vouchers.html';
        });
    }

    // Hamburger Menu Mobile Toggle (Basic setup)
    const hamburger = document.querySelector('.hamburger');
    const navUl = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (navUl.style.display === 'flex') {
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

$(document).ready(function () {
    // 1. Get the current page (e.g., "Menu.html")
    let currentPage = window.location.pathname.split("/").pop();

    // Fallback if the user is just on the root directory
    if (currentPage === "") {
        currentPage = "Home.html";
    }

    // 2. Automatically add the "active" class to the correct link
    $('.nav-links a').each(function () {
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
    $('.nav-links li').mouseenter(function () {
        // Slide to the hovered link
        moveIndicator($(this).find('a'));
    });

    $('.main-nav').mouseleave(function () {
        // Snap back to the active page when the mouse leaves the navigation area entirely
        moveIndicator($activeLink);
    });
});

$(document).ready(function () {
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


$(document).ready(function () {
    const $dashboardSection = $('#reservation-display-section');
    const $bookingsContainer = $('#bookings-list-container');
    const $modal = $('#booking-modal');

    // 1. Loop through specific local storage and generate pills
    function renderDashboard() {
        $bookingsContainer.html('<h3>Upcoming Reservations</h3>');
        let foundAnyBookings = false;

        const reserveRegex = /reser/i;

        // Loop through every single key currently in local storage
        for (let i = 0; i < localStorage.length; i++) {
            const storageKey = localStorage.key(i);

            // ONLY process this key if it contains "reserve"
            if (reserveRegex.test(storageKey)) {
                const rawData = localStorage.getItem(storageKey);

                try {
                    let bookings = JSON.parse(rawData);

                    // Check if it's an array 
                    if (Array.isArray(bookings)) {
                        let needsSave = false;

                        $.each(bookings, function (index, booking) {
                            foundAnyBookings = true;

                            // Ensure the booking has a unique ID so we can edit it later
                            if (!booking.id) {
                                booking.id = "booking_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
                                needsSave = true;
                            }

                            // Inject the pill HTML, attaching BOTH the booking ID and the Storage Key
                            $bookingsContainer.append(`
                                <div class="booking-pill" style="margin-bottom: 5px;">
                                    <h5 class="booking-pill-title">${booking.name || 'Guest'} - ${booking.date || 'Upcoming'}</h5>
                                    <button class="booking-pill-btn open-modal-btn" data-id="${booking.id}" data-key="${storageKey}">View / Edit</button>
                                </div>
                            `);
                        });

                        // If we had to generate new IDs, save the array back to its specific key
                        if (needsSave) {
                            localStorage.setItem(storageKey, JSON.stringify(bookings));
                        }
                    }
                } catch (error) {
                    // If it fails to parse, it's just random browser data, skip it
                    console.error("Skipped non-JSON data for key:", storageKey);
                }
            }
        }

        // Show or hide the whole dashboard depending on if we found anything
        if (foundAnyBookings) {
            $dashboardSection.removeClass('hidden');
        } else {
            $dashboardSection.addClass('hidden');
        }
    }

    // Call on page load
    renderDashboard();

    // 2. Open Modal (Using event delegation)
    $(document).on('click', '.open-modal-btn', function () {
        const bookingId = $(this).data('id');
        const storageKey = $(this).data('key'); // Grab the key where this data lives!

        let bookings = JSON.parse(localStorage.getItem(storageKey));

        // Find the specific booking in the array
        const booking = bookings.find(b => b.id === bookingId);

        if (booking) {
            // Fill View Mode
            $('#modal-email').text(booking.email);
            $('#modal-guests').text(booking.numPeople);
            $('#modal-date').text(booking.date);
            $('#modal-time').text(booking.time);

            // Fill Edit Mode
            $('#edit-guests').val(booking.numPeople);
            $('#edit-date').val(booking.date);
            $('#edit-time').val(booking.time);

            // Save BOTH the ID and the Key to the hidden inputs
            $('#edit-booking-id').val(booking.id);
            $('#edit-storage-key').val(storageKey);

            // Reset view
            $('#modal-view-mode').removeClass('hidden');
            $('#modal-edit-mode').addClass('hidden');
            $('#modal-title').text('Reservation Details');

            $modal.removeClass('hidden');
        }
    });

    // 3. Close Modal
    $('.close-modal').click(function () {
        $modal.addClass('hidden');
    });

    // 4. Switch to Edit Mode
    $('#btn-edit-booking').click(function () {
        $('#modal-view-mode').addClass('hidden');
        $('#modal-edit-mode').removeClass('hidden');
        $('#modal-title').text('Edit Reservation');
    });

    // 5. Save Changes back to the CORRECT Local Storage key
    $('#modal-edit-mode').submit(function (e) {
        e.preventDefault();

        const bookingId = $('#edit-booking-id').val();
        const storageKey = $('#edit-storage-key').val(); // Get the specific key

        let bookings = JSON.parse(localStorage.getItem(storageKey));

        // Find the index of the booking in the array
        const index = bookings.findIndex(b => b.id === bookingId);

        if (index !== -1) {
            // Update the specific fields
            bookings[index].numPeople = $('#edit-guests').val();
            bookings[index].date = $('#edit-date').val();
            bookings[index].time = $('#edit-time').val();

            // Save the array back to the EXACT same key it came from
            localStorage.setItem(storageKey, JSON.stringify(bookings));

            // Close modal and refresh the list
            $modal.addClass('hidden');
            renderDashboard();
        }
    });
});

$(document).ready(function() {
    // 1. Open the Modal
    $('#view-vouchers-btn').click(function() {
        renderModalVouchers();
        $('#voucher-list-modal').removeClass('hidden');
    });

    // 2. Close the Modal
    $('.close-voucher-modal').click(function() {
        $('#voucher-list-modal').addClass('hidden');
    });

    // Close modal if user clicks outside the box
    $(window).click(function(event) {
        if ($(event.target).is('#voucher-list-modal')) {
            $('#voucher-list-modal').addClass('hidden');
        }
    });

    // 3. Render the list inside the modal
    function renderModalVouchers() {
        const $container = $('#modal-vouchers-container');
        $container.empty(); // Clear existing content

        // Grab vouchers from local storage
        let storedVouchers = JSON.parse(localStorage.getItem('gusteauVouchers')) || [];

        if (storedVouchers.length === 0) {
            $container.append('<p style="text-align:center;">No vouchers purchased yet.</p>');
            return;
        }

        // Loop through and build pills
        $.each(storedVouchers, function(index, voucher) {
            // Calculate an expiration date (e.g., 1 year from purchase date)
            let purchaseDate = new Date(voucher.date);
            purchaseDate.setFullYear(purchaseDate.getFullYear() + 1);
            let validUntil = purchaseDate.toISOString().split('T')[0]; // Format YYYY-MM-DD

            const pillHtml = `
                <div class="voucher-pill">
                    <span class="voucher-pill-text">${voucher.buyerName} - €${parseFloat(voucher.amount).toFixed(2)}</span>
                    <button class="btn-view-voucher" 
                            data-name="${voucher.buyerName}" 
                            data-amount="${parseFloat(voucher.amount).toFixed(2)}" 
                            data-valid="${validUntil}">View</button>
                </div>
            `;
            $container.append(pillHtml);
        });
    }

    // 4. Handle "View" Button Click (Dynamic Tab Generation)
    $(document).on('click', '.btn-view-voucher', function() {
        const name = $(this).data('name');
        const amount = $(this).data('amount');
        const valid = $(this).data('valid');

        // Open a blank new tab
        const newTab = window.open('', '_blank');

        // Write the HTML and CSS directly into the new tab
        newTab.document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Gift Voucher - ${name}</title>
                <style>
                    /* Reset and center the voucher */
                    body {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        margin: 0;
                        background-color: #2c3e50; /* Dark background to frame it */
                        font-family: 'Times New Roman', serif;
                    }

                    /* The Voucher Container */
                    .voucher-wrapper {
                        position: relative;
                        width: 800px;
                        height: 565px; 
                        background-image: url('../Resources/Gift_Voucher.png');
                        background-size: cover;
                        background-repeat: no-repeat;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                    }

                    /* Text Overlays */
                    .overlay-text {
                        position: absolute;
                        font-size: 1.1rem;
                        color: #560216; /* Gusteau Red */
                        font-weight: bold;
                        text-transform: uppercase;
                    }

                    /* Positioning Coordinates (Adjusted for side-by-side alignment) */
                    .text-name {
                        top: 50%; /* Lifted up slightly */
                        left: 35%;
                    }

                    .text-amount {
                        top: 65.4%; /* Lifted up to center in the bottom pill */
                        left: 39%; /* Pulled back to the left to sit next to "AMOUNT :" */
                    }

                    .text-date {
                        top: 65.4%; /* Lifted up to match the amount */
                        left: 62%; /* Pulled slightly left so it doesn't hit the curved border */
                    }
                    
                    /* Print specific styles so background prints correctly */
                    @media print {
                        body { background-color: white; }
                        .voucher-wrapper { box-shadow: none; }
                        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    }
                </style>
            </head>
            <body>
                <div class="voucher-wrapper">
                    <div class="overlay-text text-name">${name}</div>
                    <div class="overlay-text text-amount">€${amount}</div>
                    <div class="overlay-text text-date">${valid}</div>
                </div>
            </body>
            </html>
        `);
        
        // Close the document stream to tell the browser it's done loading
        newTab.document.close();
    });
});