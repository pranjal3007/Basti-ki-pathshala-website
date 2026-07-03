// =====================================
// Basti Ki Pathshala
// script.js
// =====================================

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});


// ===============================
// Volunteer Form
// ===============================

const volunteerForm = document.querySelector("#volunteer form");

if (volunteerForm) {

    volunteerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("🎉 Thank you for volunteering!\n\nOur team will contact you shortly.");

        volunteerForm.reset();

    });

}


// ===============================
// Contact Form
// ===============================

const contactForm = document.querySelector("#contact form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Thank you for contacting us.\n\nWe'll get back to you soon.");

        contactForm.reset();

    });

}


// ===============================
// Newsletter
// ===============================

const newsletterButton = document.querySelector(".footer button");

if (newsletterButton) {

    newsletterButton.addEventListener("click", function () {

        const email = document.querySelector(".footer input").value;

        if (email === "") {

            alert("Please enter your email.");

        } else {

            alert("🎉 Thanks for subscribing!");

            document.querySelector(".footer input").value = "";

        }

    });

}


// ===============================
// Active Navbar Link
// ===============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ===============================
// Navbar Background on Scroll
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "#212529";

        navbar.style.transition = "0.4s";

    } else {

        navbar.style.background = "rgba(0,0,0,.75)";

    }

});


// ===============================
// Console Message
// ===============================

console.log("====================================");
console.log(" Basti Ki Pathshala Website Loaded ");
console.log(" Developed by Pranjal Kharwade ");
console.log("====================================");