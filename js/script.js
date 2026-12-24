
/* ==================================================
   MOBILE NAVIGATION
================================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

}


/* ==================================================
   SCROLL REVEAL ANIMATION
================================================== */

const revealElements = document.querySelectorAll(
    "section, .skill-category, .project, .about .card"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    // Show content normally if IntersectionObserver is unavailable

    revealElements.forEach((element) => {

        element.classList.add("active");

    });

}



/* ==================================================
   FEEDBACK FORM SUBMISSION WITH POPUP
================================================== */

const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");
const feedbackSubmit = document.getElementById("feedback-submit");

if (feedbackForm && feedbackStatus && feedbackSubmit) {

    let feedbackTimer;

    function showFeedbackPopup(message, type) {

        clearTimeout(feedbackTimer);

        feedbackStatus.textContent = message;
        feedbackStatus.className = type + " show";

        feedbackTimer = setTimeout(() => {
            feedbackStatus.classList.remove("show");
        }, 4000);

    }

    feedbackForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        feedbackSubmit.disabled = true;
        feedbackSubmit.textContent = "Sending...";

        try {

            const response = await fetch(feedbackForm.action, {
                method: "POST",
                body: new FormData(feedbackForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                feedbackForm.reset();

                showFeedbackPopup(
                    "✓ Feedback sent successfully! Thank you.",
                    "feedback-success"
                );

            } else {

                showFeedbackPopup(
                    "Sorry! Unable to send feedback. Please try again.",
                    "feedback-error"
                );

            }

        } catch (error) {

            showFeedbackPopup(
                "Connection error! Please check your internet.",
                "feedback-error"
            );

        } finally {

            feedbackSubmit.disabled = false;
            feedbackSubmit.textContent = "Submit Feedback →";

        }

    });

}

/* ===== BACK TO TOP BUTTON ===== */

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
/* ===== READING PROGRESS BAR ===== */

const scrollProgress = document.getElementById("scroll-progress");

if (scrollProgress) {
    window.addEventListener("scroll", () => {
        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;
    });
}
/* ===== DARK / LIGHT MODE TOGGLE ===== */

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

    document.body.classList.toggle("light-mode", savedTheme === "light");

    themeToggle.textContent = savedTheme === "light" ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        savedTheme === "light" ? "Switch to dark mode" : "Switch to light mode"
    );

    themeToggle.addEventListener("click", () => {

        const isLightMode = document.body.classList.toggle("light-mode");

        localStorage.setItem(
            "portfolio-theme",
            isLightMode ? "light" : "dark"
        );

        themeToggle.textContent = isLightMode ? "🌙" : "☀️";

        themeToggle.setAttribute(
            "aria-label",
            isLightMode ? "Switch to dark mode" : "Switch to light mode"
        );
    });
}
/* ACTIVE NAVIGATION HIGHLIGHTING */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});
/* WEBSITE LOADER WITH SLOW NETWORK WARNING */

const pageLoader = document.getElementById("page-loader");
const loaderMessage = document.getElementById("loader-message");
const loaderRetry = document.getElementById("loader-retry");

if (pageLoader && loaderMessage && loaderRetry) {

    let loaderTimeout;

    function hideLoader() {
        clearTimeout(loaderTimeout);

        pageLoader.classList.add("hidden");

        setTimeout(() => {
            pageLoader.remove();
        }, 500);
    }

    loaderTimeout = setTimeout(() => {

        loaderMessage.textContent =
            "Slow internet connection! Please check your network.";

        loaderRetry.style.display = "inline-block";

    }, 10000);

    loaderRetry.addEventListener("click", () => {
        window.location.reload();
    });

    if (document.readyState === "complete") {
        hideLoader();
    } else {
        window.addEventListener("load", hideLoader, { once: true });
    }
}