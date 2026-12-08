// Show or hide the navigation links on small screens.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// Close the mobile menu after a navigation link is clicked.
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});

// Automatically display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
