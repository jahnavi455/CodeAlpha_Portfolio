/* =========================
   Active Navbar Link
========================= */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 100;

        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if(link.getAttribute("href").includes(current)){

            link.classList.add("active");

        }

    });

});

/* =========================
   Scroll Animation
========================= */

const cards = document.querySelectorAll(
    ".skill-card, .project-card"
);

window.addEventListener("scroll", () => {

    cards.forEach((card) => {

        const cardTop = card.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if(cardTop < windowHeight - 100){

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }

    });

});

/* Initial Hidden State */

cards.forEach((card) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    card.style.transition = "0.6s";

});