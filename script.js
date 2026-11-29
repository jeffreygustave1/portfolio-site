// Show/Hide Featured Work

const toggleButton = document.querySelector("#toggle-btn");
const featuredWork = document.querySelector("#featured-work");

if (toggleButton && featuredWork) {
    toggleButton.addEventListener("click", () => {
        featuredWork.classList.toggle("hidden");
    });
}

// Contact Form Validation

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

    nameInput.addEventListener("input", () => {
        if (nameInput.value.trim() !== "") {
            nameError.textContent = "";
        }
    });

    emailInput.addEventListener("input", () => {
        if (emailInput.value.trim() !== "") {
            emailError.textContent = "";
        }
    });

    messageInput.addEventListener("input", () => {
        if (messageInput.value.trim() !== "") {
            messageError.textContent = "";
        }
    });
}
