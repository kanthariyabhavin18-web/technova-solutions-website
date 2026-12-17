
// Mobile Hamburger Menu

// MOBILE HAMBURGER MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// OPEN AND CLOSE MENU
menuToggle.addEventListener("click", function(event) {

    event.stopPropagation();

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";

    });

});

// CLOSE MENU WHEN CLICKING OUTSIDE
document.addEventListener("click", function(event) {

    if (
        !menuToggle.contains(event.target) &&
        !navLinks.contains(event.target)
    ) {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";

    }

});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });

});

// Contact Form

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const subject = document.getElementById("userSubject").value.trim();
    const message = document.getElementById("userMessage").value.trim();

    if (name.length < 3) {
        alert("Please enter a valid name (minimum 3 characters).");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (subject.length < 3) {
        alert("Please enter a valid subject.");
        return;
    }

    if (message.length < 10) {
        alert("Message must contain at least 10 characters.");
        return;
    }

    alert("Thank you! Your message has been submitted.");
    contactForm.reset();
});
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".service-card, .testimonial-card, .faq-item"
);

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// ACTIVE NAVIGATION HIGHLIGHT

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function(section) {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });

});

// NEWSLETTER FORM

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Thank you for subscribing to TechNova Solutions!");

    newsletterForm.reset();
});


// DARK MODE WITH LOCAL STORAGE

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

// Change and save theme
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";

    }

});

// WEBSITE PRELOADER

window.addEventListener("load", function() {

    const preloader = document.getElementById("preloader");

    preloader.classList.add("hide");

}); 