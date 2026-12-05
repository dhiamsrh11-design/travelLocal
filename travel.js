const destinations = [
    {
        id: 1,
        name: "Ipoh Railway Station",
        location: "Ipoh",
        categories: ["Heritage", "Attractions"],
        image: "ipoh-railway.jpg"
    },
    {
        id: 2,
        name: "Concubine Lane",
        location: "Ipoh",
        categories: ["Heritage", "Attractions"],
        image: "concubine-lane.jpg"
    },
    {
        id: 3,
        name: "Kellie's Castle",
        location: "Batu Gajah",
        categories: ["Heritage", "Attractions"],
        image: "kellies-castle.jpg"
    },
    {
        id: 4,
        name: "Pangkor Island",
        location: "Manjung",
        categories: ["Nature", "Adventure", "Attractions"],
        image: "pangkor-island.jpg"
    },
    {
        id: 5,
        name: "Taiping Lake Gardens",
        location: "Taiping",
        categories: ["Nature", "Lakes & Waterfalls"],
        image: "taiping-lake.jpg"
    },
    {
        id: 6,
        name: "Royal Belum State Park",
        location: "Gerik",
        categories: ["Nature", "Eco Tourism",
                     "Adventure", "Lakes & Waterfalls"],
        image: "royal-belum.jpg"
    },
    {
        id: 7,
        name: "Gua Tempurung",
        location: "Gopeng",
        categories: ["Adventure", "Nature"],
        image: "gua-tempurung.jpg"
    },
    {
        id: 8,
        name: "Kuala Sepetang",
        location: "Taiping",
        categories: ["Hidden Gems", "Eco Tourism"],
        image: "kuala-sepetang.jpg"
    },
    {
        id: 9,
        name: "Ubudiah Mosque",
        location: "Kuala Kangsar",
        categories: ["Heritage", "Attractions"],
        image: "ubudiah-mosque.jpg"
    }
];

// Find Page 3 elements

const destinationGrid =
    document.getElementById("destinationGrid");

const searchInput =
    document.getElementById("searchInput");

const categoryButtons =
    document.querySelectorAll(".category-bar button");

let selectedCategory = "All";

// Display Destination Cards

function displayDestinations(places) {

    destinationGrid.innerHTML = "";

    places.forEach(place => {

        destinationGrid.innerHTML += `
            <article class="destination-card">

                <img
                    src="images/destinations/${place.image}"
                    alt="${place.name}"
                >

                <div class="card-content">

                    <h2>${place.name}</h2>

                    <div class="card-bottom">

                        <p>📍 ${place.location}</p>

                        <a class="details-button"
                           href="destination-details.html?id=${place.id}">
                            View Details →
                        </a>

                    </div>

                </div>

            </article>
        `;
    });

    document.getElementById("noResults").hidden =
        places.length !== 0;
}

// Search and Category Filter

function filterDestinations() {

    const keyword = searchInput.value.toLowerCase().trim();

    const filtered = destinations.filter(place => {

        const matchesSearch =
            place.name.toLowerCase().includes(keyword) ||
            place.location.toLowerCase().includes(keyword);

        const matchesCategory =
            selectedCategory === "All" ||
            place.categories.includes(selectedCategory);

        return matchesSearch && matchesCategory;
    });

    displayDestinations(filtered);
}

// Run only on Destination Listing Page

if (destinationGrid) {

    searchInput.addEventListener("input", filterDestinations);

    categoryButtons.forEach(button => {

        button.setAttribute(
            "aria-pressed",
            button.dataset.category === "All"
        );

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;

            categoryButtons.forEach(item => {
                item.classList.remove("selected");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");

            filterDestinations();
        });
    });

    displayDestinations(destinations);
}
// ===================================
// PAGE 4 - DESTINATION INFORMATION
// ===================================

const destinationInformation = {

    1: {
        category: "Heritage & History",
        description: "A historic railway landmark in Ipoh.",
        hours: "Check station operating hours",
        fee: "Free for exterior viewing",
        highlights: [
            ["🏛", "Colonial architecture"],
            ["🚆", "Historic railway station"],
            ["📷", "Photography"]
        ]
    },

    2: {
        category: "Heritage & Culture",
        description: "A charming heritage street filled with local shops.",
        hours: "Shop operating hours vary",
        fee: "Free",
        highlights: [
            ["🏮", "Heritage streets"],
            ["🛍", "Local shopping"],
            ["📷", "Street photography"]
        ]
    },

    3: {
        category: "Heritage & History",
        description: "An unfinished historic mansion with unique architecture.",
        hours: "9:30 AM - 10:00 PM daily",
        fee: "Check current ticket prices",
        highlights: [
            ["🏰", "Castle architecture"],
            ["📖", "Historical background"],
            ["📷", "Photography"]
        ]
    },

    4: {
        category: "Islands & Beaches",
        description: "A tropical island escape with beautiful beaches.",
        hours: "Ferry and activity schedules vary",
        fee: "Ferry and activities charged separately",
        highlights: [
            ["🏖", "Beautiful beaches"],
            ["🤿", "Snorkelling"],
            ["🚤", "Island activities"]
        ]
    },

    5: {
        category: "Nature",
        description: "A peaceful lakeside park surrounded by historic rain trees.",
        hours: "Open daily; check local notices",
        fee: "Free",
        highlights: [
            ["🌳", "Historic rain trees"],
            ["🚶", "Lakeside walks"],
            ["📷", "Nature photography"]
        ]
    },

    6: {
        category: "Eco Tourism",
        description: "A protected tropical rainforest with rich biodiversity.",
        hours: "By arranged visit",
        fee: "Permit required; tour fees vary",
        map: "Pulau Banding Public Jetty, Gerik, Perak",
        highlights: [
            ["🌳", "Rainforest exploration"],
            ["🦜", "Wildlife watching"],
            ["🚤", "Lake adventures"]
        ]
    },

    7: {
        category: "Adventure & Caves",
        description: "A spectacular limestone cave system in Gopeng.",
        hours: "Check available tour schedules",
        fee: "Depends on selected cave tour",
        highlights: [
            ["⛰", "Limestone formations"],
            ["🥾", "Cave exploration"],
            ["🔦", "Guided adventures"]
        ]
    },

    8: {
        category: "Hidden Gems & Eco Tourism",
        description: "A charming riverside fishing village near Taiping.",
        hours: "Tour operating hours vary",
        fee: "Village access free; tours extra",
        highlights: [
            ["🎣", "Fishing village"],
            ["🌿", "Mangrove forests"],
            ["🚤", "River cruises"]
        ]
    },

    9: {
        category: "Heritage & Culture",
        description: "A magnificent royal mosque with golden domes.",
        hours: "Check visitor access and prayer times",
        fee: "Subject to visitor access",
        highlights: [
            ["🕌", "Golden domes"],
            ["🏛", "Royal heritage"],
            ["📷", "Exterior photography"]
        ]
    }
};


// ===================================
// DISPLAY SELECTED DESTINATION
// ===================================

if (document.getElementById("detailsContent")) {

    const parameters = new URLSearchParams(window.location.search);

    const destinationId = Number(parameters.get("id"));

    const place = destinations.find(
        item => item.id === destinationId
    );

    const info = destinationInformation[destinationId];

    if (!place || !info) {

        document.getElementById("detailsError").hidden = false;

    } else {

        document.getElementById("detailsContent").hidden = false;

        document.title = place.name + " - travelLocal";

        document.getElementById("detailName").textContent =
            place.name;

        document.getElementById("detailImage").src =
            "images/destinations/" + place.image;

        document.getElementById("detailImage").alt =
            place.name;

        document.getElementById("detailLocation").textContent =
            "📍 " + place.location + ", Perak";

        document.getElementById("detailCategory").textContent =
            info.category;

        document.getElementById("detailDescription").textContent =
            info.description;

        document.getElementById("detailHours").textContent =
            info.hours;

        document.getElementById("detailFee").textContent =
            info.fee;

        // Display Highlights

        document.getElementById("detailHighlights").innerHTML =
            info.highlights.map(item => `
                <div class="highlight-item">
                    <span class="highlight-icon">${item[0]}</span>
                    <p>${item[1]}</p>
                </div>
            `).join("");

        // Google Maps Directions

        const mapDestination = info.map ||
            place.name + ", " + place.location + ", Perak, Malaysia";

        document.getElementById("directionsButton").href =
            "https://www.google.com/maps/dir/?api=1&destination=" +
            encodeURIComponent(mapDestination);


        // ===================================
        // TEMPORARY REVIEW SYSTEM
        // ===================================

        let selectedRating = 0;

        const starButtons =
            document.querySelectorAll(".star-rating button");

        const storageKey = "travelLocal-reviews-" + destinationId;

        let reviews = [];

        try {
            const savedReviews =
                JSON.parse(localStorage.getItem(storageKey) || "[]");

            if (Array.isArray(savedReviews)) {
                reviews = savedReviews.filter(review =>
                    Number.isInteger(review.rating) &&
                    review.rating >= 1 &&
                    review.rating <= 5 &&
                    typeof review.comment === "string"
                );
            }
        } catch (error) {
            reviews = [];
        }

        // Select Stars

        function updateStars() {

            starButtons.forEach(button => {

                const active =
                    Number(button.dataset.rating) <= selectedRating;

                button.textContent = active ? "★" : "☆";
                button.setAttribute("aria-pressed", active);

            });
        }

        starButtons.forEach(button => {

            button.addEventListener("click", () => {

                selectedRating = Number(button.dataset.rating);

                updateStars();

            });
        });

        // Display Visitor Reviews

        function displayReviews() {

            const reviewContainer =
                document.getElementById("visitorReviews");

            reviewContainer.innerHTML = "";

            if (reviews.length === 0) {

                reviewContainer.textContent =
                    "Be the first to review.";

                document.getElementById("averageRating").textContent =
                    "No reviews yet";

                return;
            }

            reviews.forEach(review => {

                const card = document.createElement("div");
                card.className = "visitor-review";

                const name = document.createElement("strong");
                name.textContent = "Demo Visitor";

                const stars = document.createElement("div");
                stars.className = "review-stars";
                stars.textContent = "★".repeat(review.rating);

                const comment = document.createElement("p");
                comment.textContent = review.comment;

                card.append(name, stars, comment);

                reviewContainer.appendChild(card);

            });

            const average = reviews.reduce(
                (total, review) => total + review.rating, 0
            ) / reviews.length;

            document.getElementById("averageRating").textContent =
                average.toFixed(1) +
                " (" + reviews.length + " reviews)";

        }

        // Submit Review

        document.getElementById("reviewForm")
            .addEventListener("submit", function(event) {

                event.preventDefault();

                const reviewText =
                    document.getElementById("reviewText").value.trim();

                const message =
                    document.getElementById("reviewMessage");

                if (selectedRating === 0 || reviewText === "") {

                    message.textContent =
                        "Please select a rating and write your review.";

                    return;
                }

                const newReview = {
                    rating: selectedRating,
                    comment: reviewText
                };

                try {

                    localStorage.setItem(
                        storageKey,
                        JSON.stringify([...reviews, newReview])
                    );

                } catch (error) {

                    message.textContent =
                        "Unable to save review in this browser.";

                    return;
                }

                reviews.push(newReview);

                displayReviews();

                this.reset();

                selectedRating = 0;

                updateStars();

                message.textContent = "Demo review submitted!";

            });

        updateStars();
        displayReviews();

    }
}

