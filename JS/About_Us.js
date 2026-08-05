$(document).ready(function () {

    // card flip
    $('.card').on('click', function () {
        $(this).toggleClass('flipped');
    });

    // fade in sections on scroll
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                $(entry.target).addClass('visible');
            } else {
                $(entry.target).removeClass('visible');
            }
        });
    }, { threshold: 0.1 });

    $('.fade-in').each(function () {
        observer.observe(this);
    });

    // back to top button
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 300) {
            $('#back-to-top').fadeIn();
        } else {
            $('#back-to-top').fadeOut();
        }
    });

    $('#back-to-top').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 500);
    });

});