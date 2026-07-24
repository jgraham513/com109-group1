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

// Event listeners for validating user input
numPeople.addEventListener("change", removeDefaultPeople);
form.addEventListener("submit", validateForm);

// Functions to validate user input
function validateForm(event) {
    // Check for empty fields
    name.value = name.value.trim();
    email.value = email.value.trim();
    numPeople.value = numPeople.value.trim();
    date.value = date.value.trim();
    time.value = time.value.trim();

    let message = "Please fill out the following fields before submitting:\n";
    let count = 0;
    const values = {"Name": name.value, "Email": email.value, "Number of People": numPeople.value, "Date": date.value, "Time": time.value};

    for (const [key, value] of Object.entries(values)) {
        if (value == "") {
            message += ` - ${key}\n`;
            count++;
        }
    }
    if (count > 0) {
        alert(message);
        event.preventDefault();
    }
}

function removeDefaultPeople(event) {
    if (numPeople.value != "") {
        const defaultOption = document.getElementById("default");
        defaultOption.remove();
    }
}
