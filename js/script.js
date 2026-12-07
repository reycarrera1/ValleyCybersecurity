// VALLEY CYBER CONTACT FORM VALIDATION

// Get the contact form
const contactForm = document.getElementById("contactForm");

// Only run if the contact form exists on the page
if (contactForm) {

    // Listen for form submission
    contactForm.addEventListener("submit", function(event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        // Get error message elements
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const subjectError = document.getElementById("subjectError");
        const messageError = document.getElementById("messageError");

        const formStatus = document.getElementById("formStatus");

        // Reset previous errors
        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";
        formStatus.textContent = "";

        document.querySelectorAll(".form-group input, .form-group select, .form-group textarea")
            .forEach(function(field) {
                field.classList.remove("invalid");
                field.removeAttribute("aria-invalid");
            });

        let isValid = true;

        // Validate name
        if (name.length < 2) {
            nameError.textContent =
                "Please enter your full name (at least 2 characters).";

            document.getElementById("name").classList.add("invalid");
            document.getElementById("name").setAttribute("aria-invalid", "true");

            isValid = false;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            emailError.textContent =
                "Please enter a valid email address.";

            document.getElementById("email").classList.add("invalid");
            document.getElementById("email").setAttribute("aria-invalid", "true");

            isValid = false;
        }

        // Validate subject
        if (subject === "") {
            subjectError.textContent =
                "Please select a subject.";

            document.getElementById("subject").classList.add("invalid");
            document.getElementById("subject").setAttribute("aria-invalid", "true");

            isValid = false;
        }

        // Validate message
        if (message.length < 10) {
            messageError.textContent =
                "Your message must contain at least 10 characters.";

            document.getElementById("message").classList.add("invalid");
            document.getElementById("message").setAttribute("aria-invalid", "true");

            isValid = false;
        }

        // Display results
        if (isValid) {

            formStatus.textContent =
                "Thank you, " + name +
                "! Your form passed validation successfully.";

            // Clear the form
            contactForm.reset();

        } else {

            formStatus.textContent =
                "Please correct the errors above and try again.";

        }
   });

}

// ======================================
// VALLEY CYBER FEATURED PROGRAM OBJECT
// ======================================

const featuredProgram = {
    name: "Cybersecurity Fundamentals",
    duration: "4 Weeks",
    audience: "Beginners and Students",
    instructor: "Valley Cyber Education Team",
    topics: [
        "Password Security",
        "Phishing Awareness",
        "Malware Prevention",
        "Network Security"
    ]
};

// Display program information on the Programs page
const programDetails = document.getElementById("programDetails");

if (programDetails) {

    programDetails.innerHTML = `
        <h3>${featuredProgram.name}</h3>

        <p><strong>Duration:</strong> ${featuredProgram.duration}</p>

        <p><strong>Target Audience:</strong> ${featuredProgram.audience}</p>

        <p><strong>Instructor:</strong> ${featuredProgram.instructor}</p>

        <h4>Topics Covered:</h4>

        <ul>
            ${featuredProgram.topics.map(topic => `<li>${topic}</li>`).join("")}
        </ul>
    `;

}


// ======================================
// VALLEY CYBER SESSION STORAGE FEATURE
// ======================================

const visitorForm = document.getElementById("visitorForm");
const welcomeMessage = document.getElementById("welcomeMessage");

// Check whether a visitor name was previously saved
if (welcomeMessage) {
    const savedName = sessionStorage.getItem("visitorName");

    if (savedName) {
        welcomeMessage.textContent =
            "Welcome back, " + savedName +
            "! Thank you for visiting Valley Cyber.";
    }
}

// Save the visitor's name during this browser session
if (visitorForm) {

    visitorForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const visitorName =
            document.getElementById("visitorName").value.trim();

        if (visitorName !== "") {

            sessionStorage.setItem("visitorName", visitorName);

            welcomeMessage.textContent =
                "Welcome, " + visitorName +
                "! Thank you for visiting Valley Cyber.";

            visitorForm.reset();
        }

    });

}


