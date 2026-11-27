// ========================================
// PSIAPA — MAIN JAVASCRIPT
// ========================================


// Mobile navigation

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("mobile-active");

    });
}


// Close mobile menu when clicking navigation

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("mobile-active");

    });

});


// Add mobile menu styling dynamically

const mobileStyle = document.createElement("style");

mobileStyle.innerHTML = `

@media (max-width: 900px) {

    .nav-menu.mobile-active {

        position: absolute;

        top: 72px;
        left: 0;
        right: 0;

        display: flex;

        flex-direction: column;
        align-items: flex-start;

        gap: 0;

        padding: 10px 24px 20px;

        border-bottom: 1px solid #e9e9e9;

        background: rgba(255,255,255,.98);

        backdrop-filter: blur(12px);
    }

    .nav-menu.mobile-active a {

        width: 100%;

        padding: 14px 0;

        border-bottom: 1px solid #eeeeee;
    }

}

`;

document.head.appendChild(mobileStyle);


// ========================================
// Scroll reveal
// ========================================

const revealElements = document.querySelectorAll(
    ".service-card, .value-item, .process-item, .about-content"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.1
    }
);


revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// Reveal animation CSS

const revealStyle = document.createElement("style");

revealStyle.innerHTML = `

.reveal {

    opacity: 0;

    transform: translateY(20px);

    transition:
        opacity .7s ease,
        transform .7s ease;
}

.reveal.revealed {

    opacity: 1;

    transform: translateY(0);
}

`;

document.head.appendChild(revealStyle);


// ========================================
// Navbar shadow on scroll
// ========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        navbar.style.boxShadow =
            "0 5px 25px rgba(0,0,0,.04)";

    } else {

        navbar.style.boxShadow = "none";

    }

});