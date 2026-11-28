// Welcome message
console.log("Welcome to my developer portfolio!");

// Get the current year automatically
const year = new Date().getFullYear();

// Display the year in the footer
document.querySelector("footer p").textContent =
    `© ${year} My Developer Portfolio`;

// Welcome interaction
function welcomeUser() {
    alert("Welcome to my portfolio! Thanks for visiting.");
}
