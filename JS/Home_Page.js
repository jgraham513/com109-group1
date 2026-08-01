document.addEventListener("DOMContentLoaded", () => {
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

    //Nav bar hamburger menu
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
    // BUG 1 FIXED: Commented out missing function to prevent crash
    /*
    moveIndicator($activeLink);
    $('.nav-links li').mouseenter(function () {
        moveIndicator($(this).find('a'));
    });
    $('.main-nav').mouseleave(function () {
        moveIndicator($activeLink);
    });
    */

    //Getting Info from LS
    const dashboardSection = document.getElementById('reservation-display-section');
    const rawData = localStorage.getItem('reservationData');

    if (rawData && dashboardSection) {
        try {  
            const parsedData = JSON.parse(rawData);

            const emailSpan = document.getElementById('display-email');
            if (emailSpan) emailSpan.textContent = parsedData.email;

            const guestsSpan = document.getElementById('display-guests');
            if (guestsSpan) guestsSpan.textContent = new String(parsedData.numPeople + " People");

            const dateSpan = document.getElementById('display-date');
            if (dateSpan) dateSpan.textContent = new Date(parsedData.date).toLocaleDateString(undefined, { day: 'numeric', weekday: 'long', year: 'numeric', month: 'long' });

            const timeSpan = document.getElementById('display-time');
            if (timeSpan) timeSpan.textContent = parsedData.time;

            dashboardSection.classList.remove('hidden');
        } catch (error) {
            console.error("Error parsing the reservation JSON:", error);
        }
    }

    const $dashboardSection = $('#reservation-display-section');
    const $bookingsContainer = $('#bookings-list-container');
    const $modal = $('#booking-modal');

    function renderDashboard() {
        $bookingsContainer.html('<h3>Upcoming Reservations</h3>');
        let foundAnyBookings = false;

        const reserveRegex = /reser/i;
        for (let i = 0; i < localStorage.length; i++) {
            const storageKey = localStorage.key(i);
            //Regex for only reservations
            if (reserveRegex.test(storageKey)) {
                const rawData = localStorage.getItem(storageKey);
                try {
                    let bookings = JSON.parse(rawData);
                    if (Array.isArray(bookings)) {
                        let needsSave = false;

                        $.each(bookings, function (index, booking) {
                            foundAnyBookings = true;
                            if (!booking.id) {
                                booking.id = "booking_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
                                needsSave = true;
                            }
                            $bookingsContainer.append(`
                                <div class="booking-pill" style="margin-bottom: 5px;">
                                    <h5 class="booking-pill-title">${booking.name || 'Guest'} - ${booking.date || 'Upcoming'}</h5>
                                    <button class="booking-pill-btn open-modal-btn" data-id="${booking.id}" data-key="${storageKey}">View / Edit</button>
                                </div>
                            `);
                        });
                        if (needsSave) {
                            localStorage.setItem(storageKey, JSON.stringify(bookings));
                        }
                    }
                } catch (error) {
                    console.error("Skipped non-JSON data for key:", storageKey);
                }
            }
        }
        if (foundAnyBookings) {
            $dashboardSection.removeClass('hidden');
        } else {
            $dashboardSection.addClass('hidden');
        }
    }

    //Call on page load
    renderDashboard();

    $(document).on('click', '.open-modal-btn', function () {
        const bookingId = $(this).data('id');
        const storageKey = $(this).data('key');
        
        // BUG 2 FIXED: Fetch 'bookings' first, THEN search it
        let bookings = JSON.parse(localStorage.getItem(storageKey)) || [];
        const booking = bookings.find(b => b.id === bookingId);

        if (booking) {
            $('#modal-email').text(booking.email);
            $('#modal-guests').text(booking.numPeople);
            $('#modal-date').text(booking.date);
            $('#modal-time').text(booking.time);
            $('#edit-guests').val(booking.numPeople);
            $('#edit-date').val(booking.date);
            $('#edit-time').val(booking.time);
            $('#edit-booking-id').val(booking.id);
            $('#edit-storage-key').val(storageKey);
            
            //Reset view
            $('#modal-view-mode').removeClass('hidden');
            $('#modal-edit-mode').addClass('hidden');
            $('#modal-title').text('Reservation Details');

            $modal.removeClass('hidden');
        }
    });

    $('.close-modal').click(function () {
        $modal.addClass('hidden');
    });

    //Edit Mode
    $('#btn-edit-booking').click(function () {
        $('#modal-view-mode').addClass('hidden');
        $('#modal-edit-mode').removeClass('hidden');
        $('#modal-title').text('Edit Reservation');
    });

    //Save Changes in LS
    $('#modal-edit-mode').submit(function (e) {
        e.preventDefault();

        const bookingId = $('#edit-booking-id').val();
        const storageKey = $('#edit-storage-key').val(); 
        
        // BUG 3 FIXED: Fetch 'bookings' first, THEN find the index
        let bookings = JSON.parse(localStorage.getItem(storageKey)) || [];
        const index = bookings.findIndex(b => b.id === bookingId);

        if (index !== -1) {
            bookings[index].numPeople = $('#edit-guests').val();
            bookings[index].date = $('#edit-date').val();
            bookings[index].time = $('#edit-time').val();
            localStorage.setItem(storageKey, JSON.stringify(bookings));
            $modal.addClass('hidden');
            renderDashboard();
        }
    });
});

$(document).ready(function() {
    $('#view-vouchers-btn').click(function() {
        renderModalVouchers();
        $('#voucher-list-modal').removeClass('hidden');
    });
    
    $('.close-voucher-modal').click(function() {
        $('#voucher-list-modal').addClass('hidden');
    });

    //Close box if clicked outside box
    $(window).click(function(event) {
        if ($(event.target).is('#voucher-list-modal')) {
            $('#voucher-list-modal').addClass('hidden');
        }
    });

    function renderModalVouchers() {
        const $container = $('#modal-vouchers-container');
        $container.empty(); //Clear

        //Grab vouchers from LS
        let storedVouchers = JSON.parse(localStorage.getItem('gusteauVouchers')) || [];

        if (storedVouchers.length === 0) {
            $container.append('<p style="text-align:center;">No vouchers purchased yet.</p>');
            return;
        }

        //Loop for exp date
        $.each(storedVouchers, function(index, voucher) {
            let purchaseDate = new Date(voucher.date);
            purchaseDate.setFullYear(purchaseDate.getFullYear() + 1);
            let validUntil = purchaseDate.toISOString().split('T')[0];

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

    //View Voucher Button within separate tab
    $(document).on('click', '.btn-view-voucher', function() {
        const name = $(this).data('name');
        const amount = $(this).data('amount');
        const valid = $(this).data('valid');
        const newTab = window.open('', '_blank');

        //HTML + CSS
        newTab.document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Gift Voucher - ${name}</title>
                <style>
                    body {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        margin: 0;
                        background-color: #2c3e50; 
                        font-family: 'Times New Roman', serif;
                    }

                    .voucher-wrapper {
                        position: relative;
                        width: 800px;
                        height: 565px; 
                        background-image: url('../Resources/Gift_Voucher.png');
                        background-size: cover;
                        background-repeat: no-repeat;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                    }

                    .overlay-text {
                        position: absolute;
                        font-size: 1.1rem;
                        color: #560216;
                        font-weight: bold;
                        text-transform: uppercase;
                    }

                    .text-name {
                        top: 50%;
                        left: 35%;
                    }

                    .text-amount {
                        top: 65.4%;
                        left: 39%; 
                    }

                    .text-date {
                        top: 65.4%;
                        left: 62%;
                    }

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
        newTab.document.close();
    });
});