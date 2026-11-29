// Show/Hide Featured Work Section

const toggleButton = document.querySelector("#toggle-btn");
const featuredSection = document.querySelector("#featured-work");

toggleButton.addEventListener("click", () => {
    featuredSection.classList.toggle("hidden");
});
