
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
