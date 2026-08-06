$(document).ready(function () {

    $(".filter").click(function () {

        const category = $(this).data("filter");

        $(".filter").removeClass("active");
        $(this).addClass("active");

        if (category === "all") {
            $(".dish").fadeIn();
        } else {
            $(".dish").hide();

            $(".dish[data-category='" + category + "']")
                .fadeIn();
        }

    });

    $(".details-button").click(function () {

        $(this)
            .next(".details")
            .slideToggle();

    });

});