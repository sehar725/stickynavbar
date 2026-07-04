/* ==========================================================
                    SELECT ELEMENTS
========================================================== */

const navbar = document.getElementById("navbar");

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.querySelector(".nav-links");

const links = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll(".section");

const progressBar = document.getElementById("progress-bar");

/* ==========================================================
                MOBILE HAMBURGER MENU
========================================================== */

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/* ==========================================================
        CLOSE MOBILE MENU AFTER CLICKING LINK
========================================================== */

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/* ==========================================================
                SMOOTH SCROLL
========================================================== */

links.forEach(link => {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});

/* ==========================================================
            NAVBAR BACKGROUND CHANGE
========================================================== */

function navbarBackground() {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    }

    else {

        navbar.classList.remove("scrolled");

    }

}

/* ==========================================================
            ACTIVE LINK HIGHLIGHT
========================================================== */

function activeSection() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (

            window.scrollY >= sectionTop &&

            window.scrollY < sectionTop + sectionHeight

        ) {

            currentSection = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (

            link.getAttribute("href") === "#" + currentSection

        ) {

            link.classList.add("active");

        }

    });

}

/* ==========================================================
                SCROLL PROGRESS BAR
========================================================== */

function scrollProgress() {

    const scrollTop = window.scrollY;

    const pageHeight =

        document.documentElement.scrollHeight -

        document.documentElement.clientHeight;

    const progress =

        (scrollTop / pageHeight) * 100;

    progressBar.style.width = progress + "%";

}
/* ==========================================================
                DEBOUNCE FUNCTION
   Improves performance by limiting scroll event execution
========================================================== */

function debounce(func, delay) {

    let timer;

    return function () {

        clearTimeout(timer);

        timer = setTimeout(() => {

            func();

        }, delay);

    };

}

/* ==========================================================
                HIDE / SHOW NAVBAR
========================================================== */

let lastScroll = 0;

function hideShowNavbar() {

    const currentScroll = window.pageYOffset;

    // Always show navbar at the top
    if (currentScroll <= 0) {

        navbar.classList.remove("hide");

        lastScroll = currentScroll;

        return;

    }

    // Hide when scrolling down
    if (currentScroll > lastScroll) {

        navbar.classList.add("hide");

    }

    // Show when scrolling up
    else {

        navbar.classList.remove("hide");

    }

    lastScroll = currentScroll;

}

/* ==========================================================
                SCROLL EVENT
========================================================== */

const handleScroll = debounce(() => {

    navbarBackground();

    activeSection();

    scrollProgress();

    hideShowNavbar();

}, 10);

window.addEventListener("scroll", handleScroll);

/* ==========================================================
                PAGE LOAD
========================================================== */

window.addEventListener("load", () => {

    navbarBackground();

    activeSection();

    scrollProgress();

});

/* ==========================================================
                WINDOW RESIZE
========================================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 992) {

        navLinks.classList.remove("active");

    }

});

/* ==========================================================
                OPTIONAL:
Close mobile menu if user clicks outside it
========================================================== */

document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuBtn.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedMenuButton &&
        navLinks.classList.contains("active")
    ) {

        navLinks.classList.remove("active");

    }

});

/* ==========================================================
                END OF SCRIPT
========================================================== */