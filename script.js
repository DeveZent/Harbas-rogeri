
const languageButtons = document.querySelectorAll(".lang-btn");

function changeLanguage(language) {
    document.documentElement.lang = language;

    // Change all translated text
    document.querySelectorAll("[data-" + language + "]").forEach(element => {
        element.textContent = element.getAttribute("data-" + language);
    });

    // Update active language button
    languageButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );
    });
}

// Listen for language button clicks
languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});

// Set current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// HARBAS RØGERI ORDER SYSTEM

const BUSINESS_PHONE = "+4541981805"; // Replace with real number

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get customer information
    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const notes = document.getElementById("orderNotes").value;

    // Get product quantities
    const meat = Number(document.getElementById("meatQuantity").value);
    const sausage = Number(document.getElementById("sausageQuantity").value);

    // Check that at least one product is selected
    if (meat <= 0 && sausage <= 0) {
        alert("Please select at least one product.");
        return;
    }

    // Check quantities
    if (meat < 0 || sausage < 0 || meat > 100 || sausage > 100) {
        alert("Please enter a valid quantity.");
        return;
    }

    // Check language
    const isDanish = document.documentElement.lang === "da";

    // Create order message
    let message = isDanish
        ? "NY BESTILLING - HARBAS RØGERI\n\n"
        : "NOVA NARUDŽBA - HARBAS RØGERI\n\n";

    message += (isDanish ? "Navn: " : "Ime: ") + name + "\n";
    message += (isDanish ? "Telefon: " : "Telefon: ") + phone + "\n\n";

    message += isDanish ? "Produkter:\n" : "Proizvodi:\n";

    if (meat > 0) {
        message += (isDanish ? "Tørret kød: " : "Suho meso: ")
            + meat + " kg\n";
    }

    if (sausage > 0) {
        message += (isDanish ? "Hjemmelavet pølse: " : "Domaća kobasica: ")
            + sausage + " kg\n";
    }

    if (notes.trim() !== "") {
        message += "\n" + (isDanish ? "Bemærkning: " : "Napomena: ")
            + notes + "\n";
    }

    message += "\nHarbas Røgeri";

    // Open customer's SMS application
const smsLink = "sms:" + BUSINESS_PHONE
    + "?body=" + encodeURIComponent(message);

window.open(smsLink, "_self");

});