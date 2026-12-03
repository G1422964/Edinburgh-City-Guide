// Step 6: Photograph links for the saved places.
const photoUrls = {
    "edinburgh-castle": "../media/images/edinburgh-castle.jpg",
    "royal-mile": "../media/images/royal-mile.jpg",
    "national-museum": "../media/images/national-museum.jpg",
    "arthurs-seat": "../media/images/arthurs-seat.jpg",
    "princes-street-gardens": "../media/images/princes-street-gardens.jpg",
    "calton-hill": "../media/images/calton-hill.jpg"
};

// Simple JavaScript for the Edinburgh Attractions page.
// This code uses the DOM to find and hide attraction cards.

// Find the search box, category menu and attraction cards.
const searchBox = document.getElementById("search-attractions");
const categoryMenu = document.getElementById("category-filter");
const attractionCards = document.querySelectorAll(".attraction-card");
const resultCount = document.getElementById("result-count");
const noResults = document.getElementById("no-results");

// Run this code only on the Attractions page.
if (searchBox && categoryMenu) {
    function filterAttractions() {
        const searchText = searchBox.value.toLowerCase().trim();
        const selectedCategory = categoryMenu.value;
        let visibleCards = 0;

        attractionCards.forEach(function(card) {
            // Search the card text, including the name and description.
            const matchesSearch = card.textContent.toLowerCase().includes(searchText);
            const matchesCategory = selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            // Hide cards that do not match both filters.
            if (matchesSearch && matchesCategory) {
                card.hidden = false;
                visibleCards++;
            } else {
                card.hidden = true;
            }
        });

        resultCount.textContent = "Showing " + visibleCards + " attraction(s).";
        noResults.hidden = visibleCards !== 0;
    }

    // Search as the visitor types; filter when they change category.
    searchBox.addEventListener("input", filterAttractions);
    categoryMenu.addEventListener("change", filterAttractions);
}


// STEP 5: Save and remove favourite attractions.
// localStorage keeps the list saved when the visitor changes pages.
const storageName = "edinburghFavouritePlaces";

function getFavourites() {
    // Convert saved JSON text back into a JavaScript array.
    try {
        return JSON.parse(localStorage.getItem(storageName)) || [];
    } catch (error) {
        return [];
    }
}

function saveFavourites(places) {
    localStorage.setItem(storageName, JSON.stringify(places));
}

function updateSavedCount() {
    const count = document.getElementById("saved-count");
    if (count) {
        count.textContent = getFavourites().length;
    }
}

// Update the Add/Remove button labels on the Attractions page.
function updateFavouriteButtons() {
    const places = getFavourites();
    const buttons = document.querySelectorAll(".favourite-button");

    buttons.forEach(function(button) {
        const card = button.closest(".attraction-card");
        const saved = places.some(function(place) {
            return place.id === card.dataset.id;
        });
        button.textContent = saved ? "Remove from Favourites" : "Add to Favourites";
        button.setAttribute("aria-pressed", saved ? "true" : "false");
    });
}

// This code runs on the Attractions page only.
document.querySelectorAll(".favourite-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".attraction-card");
        const id = card.dataset.id;
        let places = getFavourites();
        const alreadySaved = places.some(function(place) {
            return place.id === id;
        });

        if (alreadySaved) {
            // Remove the place if it is already saved.
            places = places.filter(function(place) {
                return place.id !== id;
            });
        } else {
            // Read details from the HTML card and save them.
            places.push({
                id: id,
                name: card.querySelector("h3").textContent,
                category: card.querySelector(".attraction-category").textContent,
                area: card.querySelector(".attraction-area").textContent,
                description: card.querySelector(".attraction-description").textContent
            });
        }

        saveFavourites(places);
        updateFavouriteButtons();
        updateSavedCount();
    });
});

// This code runs on the Favourites page only.
const favouritesList = document.getElementById("favourites-list");

if (favouritesList) {
    function showFavourites() {
        const places = getFavourites();
        const emptyMessage = document.getElementById("empty-favourites");
        favouritesList.replaceChildren(); // Clear the list before drawing it again.
        emptyMessage.hidden = places.length > 0;

        places.forEach(function(place) {
            // Build a simple attraction card with the DOM.
            const card = document.createElement("article");
            // Add the photo that matches this saved place.
            if (photoUrls[place.id]) {
                const photo = document.createElement("img");
                photo.src = photoUrls[place.id];
                photo.alt = "Photo of " + place.name;
                photo.className = "attraction-photo";
                photo.loading = "lazy";
                card.appendChild(photo);
            }

            const heading = document.createElement("h3");
            heading.textContent = place.name;
            card.appendChild(heading);

            const category = document.createElement("p");
            category.textContent = place.category;
            card.appendChild(category);

            const area = document.createElement("p");
            area.textContent = place.area;
            card.appendChild(area);

            const description = document.createElement("p");
            description.textContent = place.description;
            card.appendChild(description);

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "remove-button";
            removeButton.textContent = "Remove from Favourites";
            removeButton.setAttribute("aria-label", "Remove " + place.name + " from favourites");
            removeButton.addEventListener("click", function() {
                const updatedPlaces = getFavourites().filter(function(savedPlace) {
                    return savedPlace.id !== place.id;
                });
                saveFavourites(updatedPlaces);
                showFavourites();
            });

            card.appendChild(removeButton);
            favouritesList.appendChild(card);
        });

        updateSavedCount();
    }

    showFavourites();
}

updateFavouriteButtons();
updateSavedCount();

// STEP 6: Open and close the attraction details panel.
document.querySelectorAll(".details-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        button.textContent = willOpen ? "Hide Details" : "View Details";
        button.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
});

// STEP 7: Basic contact form validation using JavaScript and the DOM.
// This is a demonstration only: no message is sent to a server.
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Stop the browser from submitting the form.

        const nameInput = document.getElementById("contact-name");
        const emailInput = document.getElementById("contact-email");
        const messageInput = document.getElementById("contact-message");
        const formStatus = document.getElementById("form-status");

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        let firstInvalidField = null;

        // Clear old messages before checking the new values.
        document.getElementById("name-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("message-error").textContent = "";
        formStatus.textContent = "";

        if (name === "") {
            document.getElementById("name-error").textContent = "Please enter your name.";
            firstInvalidField = nameInput;
        }

        // Check that the email has a basic address format.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            document.getElementById("email-error").textContent = "Please enter a valid email address.";
            if (!firstInvalidField) firstInvalidField = emailInput;
        }

        if (message === "") {
            document.getElementById("message-error").textContent = "Please write a message.";
            if (!firstInvalidField) firstInvalidField = messageInput;
        }

        if (firstInvalidField) {
            firstInvalidField.focus();
        } else {
            formStatus.textContent = "Form checked successfully! This is a demo, so your message was not sent.";
        }
    });
}
