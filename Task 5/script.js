document.getElementById("contactForm").addEventListener("submit", function(event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const errorMsg = document.getElementById("errorMsg");

    if (name === "" || email === "") {
        event.preventDefault();
        errorMsg.textContent = "Please fill in all fields.";
    } else {
        errorMsg.textContent = "";
        alert("Form submitted successfully!");
    }
});