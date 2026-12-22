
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
   FEEDBACK FORM SUBMISSION
================================================== */

const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");
const feedbackSubmit = document.getElementById("feedback-submit");

if (feedbackForm && feedbackStatus && feedbackSubmit) {

    feedbackForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        feedbackSubmit.disabled = true;
        feedbackSubmit.textContent = "Sending...";

        feedbackStatus.textContent = "";
        feedbackStatus.className = "";

        try {

            const response = await fetch(feedbackForm.action, {
                method: "POST",
                body: new FormData(feedbackForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                feedbackStatus.textContent =
                    "Thank you! Your feedback has been sent successfully.";

                feedbackStatus.className = "feedback-success";

                feedbackForm.reset();

            } else {

                feedbackStatus.textContent =
                    "Sorry, something went wrong. Please try again.";

                feedbackStatus.className = "feedback-error";

            }

        } catch (error) {

            feedbackStatus.textContent =
                "Unable to send feedback. Please check your internet connection.";

            feedbackStatus.className = "feedback-error";

        } finally {

            feedbackSubmit.disabled = false;
            feedbackSubmit.textContent = "Submit Feedback →";

        }

    });

}
