
// Automatically update copyright year

document.getElementById("year").textContent =
    new Date().getFullYear();

// Smooth scrolling navigation

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Website loading confirmation

console.log("Portfolio Website Loaded Successfully!");
