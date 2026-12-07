
// Get HTML elements

let dobInput = document.getElementById("dob");
let calculateBtn = document.getElementById("calculateBtn");
let ageResult = document.getElementById("ageResult");

// Set minimum and maximum date

let today = new Date();

function formatDate(date) {
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

dobInput.min = "1900-01-01";
dobInput.max = formatDate(today);


// Age calculation function

function calculateAge() {

    // Get DOB

    if (dobInput.value === "") {
        ageResult.innerHTML = "Please enter your date of birth";
        return;
    }

    // Read year, month and day

    let [birthYear, birthMonth, birthDay] =
        dobInput.value.split("-").map(Number);

    // Get current date every time the button is clicked

    let currentDate = new Date();

    let currentYear = currentDate.getFullYear();
    let currentMonth = currentDate.getMonth() + 1;
    let currentDay = currentDate.getDate();

    // Validate date

    let birthDate = new Date(
        birthYear,
        birthMonth - 1,
        birthDay
    );

    if (
        birthDate.getFullYear() !== birthYear ||
        birthDate.getMonth() !== birthMonth - 1 ||
        birthDate.getDate() !== birthDay
    ) {
        ageResult.innerHTML = "Please enter a valid date";
        return;
    }

    if (birthYear < 1900) {
        ageResult.innerHTML = "Year must be 1900 or later";
        return;
    }

    if (birthDate > currentDate) {
        ageResult.innerHTML = "Future dates are not allowed";
        return;
    }

    // Calculate age

    let years = currentYear - birthYear;
    let months = currentMonth - birthMonth;
    let days = currentDay - birthDay;

    // Adjust days

    if (days < 0) {

        months--;

        let previousMonthDays = new Date(
            currentYear,
            currentMonth - 1,
            0
        ).getDate();

        days = days + previousMonthDays;
    }

    // Adjust months

    if (months < 0) {
        years--;
        months += 12;
    }

    // Display result

    ageResult.innerHTML =
        years + " Years, " +
        months + " Months, " +
        days + " Days";
}


// Button click event

calculateBtn.addEventListener("click", calculateAge);

// reset button event

let resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", function() {

    dobInput.value = "";

    ageResult.innerHTML = "Your age will appear here";

});
