document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    // Clear old error messages
    document.getElementById("firstNameError").textContent = "";
    document.getElementById("lastNameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("reasonError").textContent = "";
    document.getElementById("messageError").textContent = "";

    let isValid = true;

    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();
    let reason = document.getElementById("reason").value;
    let message = document.getElementById("message").value.trim();

    // First Name Validation
    if (firstName === "") {
        document.getElementById("firstNameError").textContent =
            "First name is required";
        isValid = false;
    }

    // Last Name Validation
    if (lastName === "") {
        document.getElementById("lastNameError").textContent =
            "Last name is required";
        isValid = false;
    }

    // Email Validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").textContent =
            "Email is required";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent =
            "Enter a valid email address";
        isValid = false;
    }

    // Dropdown Validation
    if (reason === "") {
        document.getElementById("reasonError").textContent =
            "Please select a reason";
        isValid = false;
    }

    // Message Validation
    if (message === "") {
        document.getElementById("messageError").textContent =
            "Message is required";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
    }

});