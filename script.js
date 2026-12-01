
// Join Club Button
const joinButtons = document.querySelectorAll(".join-btn");

joinButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        if (button.innerText === "Join Club") {
            button.innerText = "Joined ✓";
            button.style.background = "green";
            alert("Congratulations! You joined the club.");
        } else {
            button.innerText = "Join Club";
            button.style.background = "#6444b5";
            alert("You left the club.");
        }
    });
});

// Event Registration
const eventButtons = document.querySelectorAll(".event-btn");

eventButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Thank you! Your event registration request is received.");
        button.innerText = "Registered ✓";
        button.disabled = true;
    });
});

// Search Clubs
const searchInput = document.getElementById("searchInput");
const clubCards = document.querySelectorAll(".club-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function() {

    let searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    clubCards.forEach(function(card) {

        let clubName = card.querySelector("h3").innerText.toLowerCase();

        if (clubName.includes(searchText)) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (visibleCount === 0) {
        noResults.innerText = "No clubs found!";
    } else {
        noResults.innerText = "";
    }
});

console.log("CampusConnect Website Loaded Successfully!");
