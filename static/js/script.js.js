// Navbar background change on scroll
window.addEventListener("scroll", function () {
    const navbar = document.getElementById("navbar");
    navbar.style.background = window.scrollY > 50 ? "rgba(0,0,0,0.9)" : "transparent";
});

// Movie card hover
document.querySelectorAll(".card img").forEach(card => {
    card.addEventListener("mouseenter", () => { card.style.transform = "scale(1.15)"; card.style.zIndex = "10"; });
    card.addEventListener("mouseleave", () => { card.style.transform = "scale(1)"; card.style.zIndex = "1"; });
});
