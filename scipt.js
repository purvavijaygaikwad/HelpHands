
// =============================================
// HELPHANDS WEBSITE - ADVANCED JAVASCRIPT
// =============================================


// =============================================
// 1. MOBILE NAVIGATION
// =============================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    document.querySelectorAll("#navMenu a").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// =============================================
// 2. ANIMATED IMPACT STATISTICS
// =============================================

const counters = document.querySelectorAll("[data-count]");

function animateCounter(counter) {

    const target = Number(counter.dataset.count);

    if (!Number.isFinite(target)) return;

    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.floor(
            target * easedProgress
        ).toLocaleString("en-IN");

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }

    }

    requestAnimationFrame(updateCounter);

}

if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                counterObserver.unobserve(entry.target);

            }

        });

    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

} else {

    counters.forEach(counter => {
        animateCounter(counter);
    });

}


// =============================================
// 3. INTERACTIVE LEAFLET MAP
// =============================================

const mapElement = document.getElementById("map");

if (mapElement && typeof L !== "undefined") {

    const map = L.map("map").setView([22.5, 78.9], 5);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
    ).addTo(map);

    L.marker([22.5, 78.9])
        .addTo(map)
        .bindPopup(
            "<b>Welcome to HelpHands!</b><br>Community support starts here."
        );

    map.on("click", function(event) {

        const latitude = event.latlng.lat.toFixed(4);
        const longitude = event.latlng.lng.toFixed(4);

        L.marker(event.latlng)
            .addTo(map)
            .bindPopup(
                `<b>Selected Location</b><br>
                Latitude: ${latitude}<br>
                Longitude: ${longitude}`
            )
            .openPopup();

    });

}


// =============================================
// 4. COMMON FORM VALIDATION
// =============================================

function isValidEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}

function showStatus(element, message, success = true) {

    if (!element) return;

    element.textContent = message;

    element.style.color = success ? "#176B4B" : "#C0392B";

    element.setAttribute("role", "status");

}


// =============================================
// 5. CONTACT FORM
// DEMO ONLY - NO BACKEND
// =============================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const status = document.getElementById("contactStatus");

        if (!name || !email || !message) {

            showStatus(status, "Please complete all fields.", false);
            return;

        }

        if (!isValidEmail(email)) {

            showStatus(status, "Please enter a valid email address.", false);
            return;

        }

        showStatus(
            status,
            `Thank you, ${name}! Your demo message has been submitted.`
        );

        contactForm.reset();

    });

}


// =============================================
// 6. FIND HELP FORM
// DEMO ONLY - NO DATABASE
// =============================================

const helpForm = document.getElementById("helpForm");

if (helpForm) {

    helpForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("helpName").value.trim();
        const email = document.getElementById("helpEmail").value.trim();

        const status = document.getElementById("helpStatus");

        if (!name || !email) {

            showStatus(status, "Please enter your name and email.", false);
            return;

        }

        if (!isValidEmail(email)) {

            showStatus(status, "Please enter a valid email address.", false);
            return;

        }

        showStatus(
            status,
            `Thank you, ${name}! Your demo help request has been submitted.`
        );

        helpForm.reset();

    });

}


// =============================================
// 7. VOLUNTEER REGISTRATION FORM
// DEMO ONLY - NO DATABASE
// =============================================

const volunteerForm = document.getElementById("volunteerForm");

if (volunteerForm) {

    volunteerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("volName").value.trim();
        const email = document.getElementById("volEmail").value.trim();

        const status = document.getElementById("volStatus");

        if (!name || !email) {

            showStatus(status, "Please enter your name and email.", false);
            return;

        }

        if (!isValidEmail(email)) {

            showStatus(status, "Please enter a valid email address.", false);
            return;

        }

        showStatus(
            status,
            `Thank you, ${name}! Your demo volunteer registration is successful. 💚`
        );

        volunteerForm.reset();

    });

}


// =============================================
// 8. DONATION INTEREST FORM
// DEMO ONLY - NO PAYMENT PROCESSING
// =============================================

const donationForm = document.getElementById("donationForm");

if (donationForm) {

    donationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("donorName").value.trim();
        const email = document.getElementById("donorEmail").value.trim();

        const status = document.getElementById("donationStatus");

        if (!name || !email) {

            showStatus(status, "Please enter your name and email.", false);
            return;

        }

        if (!isValidEmail(email)) {

            showStatus(status, "Please enter a valid email address.", false);
            return;

        }

        showStatus(
            status,
            `Thank you, ${name}! Your donation interest has been recorded in this demo.`
        );

        donationForm.reset();

    });

}


// =============================================
// 9. LOGIN FORM
// DEMO ONLY - NO AUTHENTICATION
// =============================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const status = document.getElementById("loginStatus");

        if (!email || !password) {

            showStatus(status, "Please enter your email and password.", false);
            return;

        }

        if (!isValidEmail(email)) {

            showStatus(status, "Please enter a valid email address.", false);
            return;

        }

        showStatus(
            status,
            "This is a demo login. Real account authentication is not connected yet."
        );

    });

}


// =============================================
// 10. REGISTRATION FORM
// DEMO ONLY - NO DATABASE
// =============================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();

        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const status = document.getElementById("registerStatus");

        if (!name || !email || !password || !confirmPassword) {

            showStatus(status, "Please complete all required fields.", false);
            return;

        }

        if (!isValidEmail(email)) {

            showStatus(status, "Please enter a valid email address.", false);
            return;

        }

        if (password.length < 8) {

            showStatus(status, "Password must contain at least 8 characters.", false);
            return;

        }

        if (password !== confirmPassword) {

            showStatus(status, "Passwords do not match.", false);
            return;

        }

        showStatus(
            status,
            `Thank you, ${name}! Your demo registration is successful.`
        );

        registerForm.reset();

    });

}


// =============================================
// 11. FORGOT PASSWORD FORM
// DEMO ONLY - NO EMAIL DELIVERY
// =============================================

const resetForm = document.getElementById("resetForm");

if (resetForm) {

    resetForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("resetEmail").value.trim();

        const status = document.getElementById("resetStatus");

        if (!email) {

            showStatus(status, "Please enter your email address.", false);
            return;

        }

        if (!isValidEmail(email)) {

            showStatus(status, "Please enter a valid email address.", false);
            return;

        }

        showStatus(
            status,
            "This is a demo. Password recovery email is not connected yet."
        );

        resetForm.reset();

    });

}


// =============================================
// END OF HELPHANDS JAVASCRIPT
// =============================================
