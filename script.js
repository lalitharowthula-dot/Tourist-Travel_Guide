console.log("Welcome to ExploreWorld!");

const searchInput = document.getElementById("searchInput");
const destinationCards = document.querySelectorAll(".card");

searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.toLowerCase();

    destinationCards.forEach(function(card) {
        const destinationName = card.querySelector("h3").textContent.toLowerCase();

        if (destinationName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});