// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


// PRODUCT CATEGORY FILTER TABS

const tabButtons = document.querySelectorAll(".tab-btn");
const productCards = document.querySelectorAll(".product-card");

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        tabButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        productCards.forEach((card) => {
            const matches = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("is-hidden", !matches);
        });
    });
});


// ENQUIRY FORM (AJAX to FormSubmit)

const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

if (enquiryForm && formMessage) {
    enquiryForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitBtn = enquiryForm.querySelector('button[type="submit"]');
        const data = new FormData(enquiryForm);
        const name = (data.get("name") || "").toString().trim();
        const furniture = (data.get("furniture") || "").toString().trim();

        // Add FormSubmit metadata
        data.append("_subject", `Furniture Enquiry - ${furniture}`);
        data.append("_captcha", "false");

        formMessage.style.color = "#35251D";
        formMessage.textContent = "Sending your enquiry...";
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
        }

        try {
            const response = await fetch("https://formsubmit.co/ajax/harishraj01100@gmail.com", {
                method: "POST",
                headers: {
                    Accept: "application/json"
                },
                body: data
            });

            if (response.ok) {
                formMessage.style.color = "#2E6F40";
                formMessage.textContent = `Thank you, ${name}! Your ${furniture} enquiry has been sent. We will contact you shortly.`;
                enquiryForm.reset();
            } else {
                formMessage.style.color = "#A63A2B";
                formMessage.textContent = "Could not send your enquiry right now. Please try again or call Nanda Kumar D at 7200135139 / 9841135139.";
            }
        } catch (error) {
            formMessage.style.color = "#A63A2B";
            formMessage.textContent = "Network error. Please check your connection and try again, or call 7200135139 / 9841135139.";
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Submit Enquiry";
            }
        }
    });
}