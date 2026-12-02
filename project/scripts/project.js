/* Explore Cross River - Main JavaScript
   Author: Adie G. Ushie
*/

const destinations = [
    {
        id: "obudu",
        name: "Obudu Mountain Resort",
        location: "Obanliku, Cross River State",
        description: "Explore beautiful mountain scenery and enjoy the cool atmosphere of this popular tourist destination.",
        category: "Mountains",
        image: "images/obudu.jpg",
        link: "attractions.html#obudu"
    },
    {
        id: "agbokim",
        name: "Agbokim Waterfalls",
        location: "Etung, Cross River State",
        description: "Discover cascading waterfalls surrounded by green vegetation.",
        category: "Waterfalls",
        image: "images/agbokim.jpg",
        link: "attractions.html#agbokim"
    },
    {
        id: "kwa",
        name: "Kwa Falls",
        location: "Akamkpa, Cross River State",
        description: "Visit a beautiful natural waterfall and enjoy its peaceful surroundings.",
        category: "Waterfalls",
        image: "images/kwa-falls.jpg",
        link: "attractions.html#kwa"
    },
    {
        id: "national-park",
        name: "Cross River National Park",
        location: "Cross River State",
        description: "Discover a protected natural environment known for its rainforest and wildlife.",
        category: "Nature",
        image: "images/cross-river-national-park.jpg",
        link: "attractions.html#national-park"
    }
];

const menuButton = document.querySelector("#menu-toggle");
const mainNavigation = document.querySelector("#main-nav");
const yearElement = document.querySelector("#currentyear");
const modifiedElement = document.querySelector("#lastModified");

function displayCurrentYear() {
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function displayLastModified() {
    if (modifiedElement) {
        modifiedElement.textContent = document.lastModified;
    }
}

function toggleNavigation() {
    if (menuButton && mainNavigation) {
        const isOpen = mainNavigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
    }
}

function displayDestinations(destinationList) {
    const destinationContainer = document.querySelector("#destination-list");

    if (destinationContainer) {
        destinationContainer.innerHTML = destinationList.map((destination) => `
            <article class="attraction-card" id="${destination.id}">
                <img
                    src="${destination.image}"
                    alt="${destination.name}"
                    width="600"
                    height="400"
                    loading="lazy">
                <h2>${destination.name}</h2>
                <p><strong>Location:</strong> ${destination.location}</p>
                <p>${destination.description}</p>
                <p><strong>Category:</strong> ${destination.category}</p>
                <a href="${destination.link}">Learn more</a>
            </article>
        `).join("");
    }
}

function searchDestinations() {
    const searchInput = document.querySelector("#destination-search");

    if (searchInput) {
        const searchTerm = searchInput.value.toLowerCase();

        const filteredDestinations = destinations.filter((destination) => {
            return destination.name.toLowerCase().includes(searchTerm) ||
                destination.category.toLowerCase().includes(searchTerm) ||
                destination.location.toLowerCase().includes(searchTerm);
        });

        displayDestinations(filteredDestinations);

        const resultMessage = document.querySelector("#search-message");

        if (resultMessage) {
            resultMessage.textContent = filteredDestinations.length > 0
                ? `Found ${filteredDestinations.length} destination(s).`
                : "No destinations found. Try another search.";
        }
    }
}

function handleVisitorForm() {
    const visitorForm = document.querySelector("#contact-form");
    const formMessage = document.querySelector("#form-message");

    if (visitorForm) {
        visitorForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nameInput = document.querySelector("#visitor-name");

            if (nameInput && nameInput.value.trim() !== "") {
                const visitorName = nameInput.value.trim();

                localStorage.setItem("exploreCrossRiverVisitorName", visitorName);

                if (formMessage) {
                    formMessage.textContent = `Thank you, ${visitorName}! Your name has been saved in this browser. This demonstration form does not send messages.`;
                }

                visitorForm.reset();
            } else if (formMessage) {
                formMessage.textContent = "Please enter your name before submitting.";
            }
        });
    }
}

function welcomeReturningVisitor() {
    const greeting = document.querySelector("#returning-visitor");
    const savedName = localStorage.getItem("exploreCrossRiverVisitorName");

    if (greeting && savedName) {
        greeting.textContent = `Welcome back, ${savedName}!`;
    }
}

function initializeWebsite() {
    displayCurrentYear();
    displayLastModified();
    displayDestinations(destinations);
    welcomeReturningVisitor();
    handleVisitorForm();

    if (menuButton) {
        menuButton.addEventListener("click", toggleNavigation);
    }

    const searchInput = document.querySelector("#destination-search");

    if (searchInput) {
        searchInput.addEventListener("input", searchDestinations);
    }
}

initializeWebsite();