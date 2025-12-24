const menuItems = document.querySelectorAll(".text");

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        menuItems.forEach(i => i.style.backgroundColor = "transparent");
        item.style.backgroundColor = "#f4f6f7";
    });
});

const searchIcon = document.querySelector(".ri-search-line");
searchIcon.addEventListener("click", () => {
    const query = prompt("What are you looking for?");
    if (query) {
        alert(`Searching for: ${query}`);
    }
});

const exploreBtn = document.getElementById("try");
exploreBtn.addEventListener("click", () => {
    document.getElementById("page2").scrollIntoView({
        behavior: "smooth"
    });
});

const loginBtn = document.getElementById("login");
loginBtn.addEventListener("click", () => {
    alert("Redirecting to Login Page...");
});

const cards = document.querySelectorAll(".common");
cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });

    card.addEventListener("click", () => {
        alert("Learn more about this feature 🚀");
    });
});

window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 10) {
        header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    } else {
        header.style.boxShadow = "none";
    }
});
