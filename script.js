console.log("Stackly Supply Chain Website Loaded Successfully");

function toggleMenu() {
    const ul = document.querySelector("nav ul");
    const btn = document.querySelector(".menu-toggle");
    ul.classList.toggle("active");
    btn.classList.toggle("active");
}

// Close menu when any nav link is clicked
document.querySelectorAll("nav ul li a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.querySelector("nav ul").classList.remove("active");
        document.querySelector(".menu-toggle").classList.remove("active");
    });
});

// Close menu when clicking outside
document.addEventListener("click", function(e) {
    const nav = document.querySelector("nav");
    const ul = document.querySelector("nav ul");
    if (ul.classList.contains("active") && !nav.contains(e.target)) {
        ul.classList.remove("active");
        document.querySelector(".menu-toggle").classList.remove("active");
    }
});
