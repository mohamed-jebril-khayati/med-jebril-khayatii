

// Mobile Navigation

let menuToggle = document.getElementById("menu-toggle");
let navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    let isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a link

let navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// Reservation Form Validation

let reservationForm = document.getElementById("reservation-form");

let reservationDate = document.getElementById("date");

let formMessage = document.getElementById("form-message");

// Prevent selecting a past date

let today = new Date().toISOString().split("T")[0];

reservationDate.min = today;

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let date = reservationDate.value;

    let people = document.getElementById("people").value;

    if (name === "" || email === "" || date === "" || people === "") {

        formMessage.className = "error";

        formMessage.textContent = "Please fill in all required fields.";

        return;

    }

    if (new Date(date + "T00:00:00") < new Date(today + "T00:00:00")) {

        formMessage.className = "error";

        formMessage.textContent = "Please choose a valid date.";

        return;

    }

    if (Number(people) < 1 || Number(people) > 20) {

        formMessage.className = "error";

        formMessage.textContent = "Choose between 1 and 20 people.";

        return;

    }

    formMessage.className = "success";

    formMessage.textContent =
        "Thank you " + name + "! Your reservation request has been received.";

    reservationForm.reset();

    reservationDate.min = today;

});
