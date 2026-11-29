// =====================
// Show/Hide Featured Work
// =====================

const toggleButton = document.querySelector("#toggle-btn");
const featuredWork = document.querySelector("#featured-work");

if (toggleButton && featuredWork) {
    toggleButton.addEventListener("click", () => {
        featuredWork.classList.toggle("hidden");
    });
}

// =====================
// Change Text Button
// =====================

const changeTextBtn = document.querySelector("#change-text-btn");
const welcomeMessage = document.querySelector("#welcome-message");

if (changeTextBtn && welcomeMessage) {
    changeTextBtn.addEventListener("click", () => {
        welcomeMessage.textContent =
            "Thanks for visiting my portfolio!";
    });
}

// =====================
// Style Change While Typing
// =====================

const colorInput = document.querySelector("#color-input");
const colorText = document.querySelector("#color-text");

if (colorInput && colorText) {

    colorInput.addEventListener("input", () => {

        if (colorInput.value.length > 0) {
            colorText.style.color = "blue";
        } else {
            colorText.style.color = "black";
        }

    });

}

// =====================
// Dynamic List
// =====================

const addSkillBtn = document.querySelector("#add-skill-btn");
const skillInput = document.querySelector("#skill-input");
const skillsList = document.querySelector("#skills-list");

if (addSkillBtn && skillInput && skillsList) {

    addSkillBtn.addEventListener("click", () => {

        const skill = skillInput.value.trim();

        if (skill !== "") {

            const newItem = document.createElement("li");

            newItem.textContent = skill;

            skillsList.appendChild(newItem);

            skillInput.value = "";

        }

    });

}

// =====================
// Contact Form Validation
// =====================

const form = document.querySelector("#contact-form");

if (form) {

    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const messageInput = document.querySelector("#message");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");

    form.addEventListener("submit", (event) => {

        let valid = true;

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";

        if (nameInput.value.trim() === "") {
            nameError.textContent = "Name is required.";
            valid = false;
        }

        if (emailInput.value.trim() === "") {
            emailError.textContent = "Email is required.";
            valid = false;
        }

        if (messageInput.value.trim() === "") {
            messageError.textContent = "Message is required.";
            valid = false;
        }

        if (!valid) {
            event.preventDefault();
        }

    });

}
