
// SILENT CHANGER PORTFOLIO
// JavaScript interactions

document.addEventListener("DOMContentLoaded", function () {

    console.log("Silent Changer Portfolio is running!");

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
    



    

    // Select website sections and cards
    const revealElements = document.querySelectorAll(
        ".section, .skill-card, .project-card"
    );

    // Add animation class
    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Create animation observer
    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    // Observe each element
    revealElements.forEach(function (element) {
        observer.observe(element);
    });

});
