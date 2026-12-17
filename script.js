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


// ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

if (enquiryForm && formMessage) {
    enquiryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const data = new FormData(enquiryForm);
        const name = (data.get("name") || "").toString().trim();
        const phone = (data.get("phone") || "").toString().trim();
        const email = (data.get("email") || "").toString().trim();
        const furniture = (data.get("furniture") || "").toString().trim();
        const message = (data.get("message") || "").toString().trim();

        const subject = encodeURIComponent(`Furniture Enquiry - ${furniture}`);
        const body = encodeURIComponent(
            `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "N/A"}\nCategory: ${furniture}\nRequirements: ${message || "N/A"}`
        );

        formMessage.innerHTML = "";
        formMessage.style.color = "#35251D";

        const confirmText = document.createTextNode(
            `Thank you, ${name}. Your ${furniture} enquiry is ready — `
        );
        const mailLink = document.createElement("a");
        mailLink.href = `mailto:BMFffurnitures@yahoo.in?subject=${subject}&body=${body}`;
        mailLink.textContent = "click here to send via email";
        mailLink.style.color = "#9E6944";
        mailLink.style.fontWeight = "bold";

        const callText = document.createTextNode(
            " or call Nanda Kumar D at 7200135139 / 9841135139."
        );

        formMessage.appendChild(confirmText);
        formMessage.appendChild(mailLink);
        formMessage.appendChild(callText);
    });
}
