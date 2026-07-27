// Get HTML element values
const name = document.getElementById("name");
const email = document.getElementById("email");
const numPeople = document.getElementById("numPeople");
const date = document.getElementById("date");
const time = document.getElementById("time");

const form = document.getElementById("reservationForm");

// Set min and max dates for reservation (max 6 weeks from today)
const today = new Date();
const maxDate = new Date();
maxDate.setDate(maxDate.getDate() + 42);

date.min = today.toISOString().split("T")[0];
date.max = maxDate.toISOString().split("T")[0];

// Removes default option from dropdowns once user selects a value
$("#time, #numPeople").one("change", function () {
    $(this).find("option:first").prop("disabled", true);
});

// Close success message and redirects user to homepage when close button on success box is clicked
$("#closeBtn").on("click", function () {
    $("#successMessage").fadeOut();
    $("#time, #numPeople").each(function () {
        $(this).find("option:first").prop("disabled", false);
    });
    window.location.href = "Home.html";
});

// Validate form on submit
$("#reservationForm").on("submit", validateForm);

// Function to validate user input
function validateForm(event) {

    event.preventDefault();
    // Check for empty fields
    let count = 0;
    const values = {
        "name": $("#name").val().trim(),
        "email": $("#email").val().trim(),
        "numPeople": $("#numPeople").val().trim(),
        "date": $("#date").val().trim(),
        "time": $("#time").val().trim()
    };
    // Check each field for values display required label if empty
    for (const [key, value] of Object.entries(values)) {

        $("#" + key + "-req").css("visibility", "hidden");

        if (value === "") {
            $("#" + key + "-req").css("visibility", "visible");
            count++;
        }
    }
    if (count === 0) {
        $("#successMessage").fadeIn();

        let reservations = JSON.parse(localStorage.getItem("reservationData")) || [];

        reservations.push(values);
        localStorage.setItem("reservationData", JSON.stringify(reservations));
    }
}