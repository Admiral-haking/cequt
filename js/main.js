// Music Control
const musicToggle = document.getElementById("music-toggle");
const audio = document.getElementById("background-music");
const form = document.getElementById("newsletter-form");
const emailInput = document.getElementById("email-input");
const formMessage = document.getElementById("form-message");

musicToggle.addEventListener("click", () => {
    if (audio.paused) {
        audio.play().catch(error => {
            console.log("Audio play error:", error);
        });
        musicToggle.classList.remove("fa-volume-mute");
        musicToggle.classList.add("fa-volume-up");
    } else {
        audio.pause();
        musicToggle.classList.remove("fa-volume-up");
        musicToggle.classList.add("fa-volume-mute");
    }
});

// Typing Effect
const typingElement = document.querySelector(".typing");
const messages = [
    "Innovate with Code",
    "Engineering the Future",
    "Tech Workshops",
    "Creative Projects"
];
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentMessage = messages[typingIndex];

    if (!isDeleting && charIndex < currentMessage.length) {
        typingElement.textContent = currentMessage.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(type, 120);
    } else if (isDeleting && charIndex > 0) {
        typingElement.textContent = currentMessage.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(type, 60);
    } else if (!isDeleting && charIndex === currentMessage.length) {
        isDeleting = true;
        setTimeout(type, 1000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        typingIndex = (typingIndex + 1) % messages.length;
        setTimeout(type, 200);
    }
}

type();

// Countdown Timer
const countdownDate = new Date("2025-09-10T00:00:00").getTime();
const interval = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    if (distance < 0) {
        clearInterval(interval);
        document.getElementById("countdown").innerHTML = "We are live!";
    } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        updateNumber("days", days);
        updateNumber("hours", hours);
        updateNumber("minutes", minutes);
        updateNumber("seconds", seconds);
    }
}, 1000);

function updateNumber(id, value) {
    const element = document.getElementById(id);
    const current = parseInt(element.textContent);
    if (current !== value) {
        element.style.animation = "rotateNumber 0.3s ease-in-out";
        element.textContent = value.toString().padStart(2, "0");
        setTimeout(() => {
            element.style.animation = "";
        }, 300);
    } else {
        element.textContent = value.toString().padStart(2, "0");
    }
}

// Newsletter Form

form.addEventListener("submit", async(e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        formMessage.textContent = "Please enter a valid email.";
        formMessage.className = "form-message error";
        return;
    }

    try {
        const response = await fetch("/api/subscribe", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({ email })
        });

        const data = await response.json();
        if (response.ok) {
            formMessage.textContent = "Subscribed successfully!";
            formMessage.className = "form-message success";
            emailInput.value = "";
            setTimeout(() => {
                formMessage.textContent = "";
                formMessage.className = "form-message";
            }, 3000);
        } else {
            formMessage.textContent = data.error || "Subscription failed.";
            formMessage.className = "form-message error";
        }
    } catch (error) {
        formMessage.textContent = "Something went wrong. Try again.";
        formMessage.className = "form-message error";
    }
});

// Parallax Scrolling
window.addEventListener("scroll", () => {
    const logo = document.querySelector(".logo");
    const card = document.querySelector(".card");
    const scrollY = window.scrollY;
    logo.style.transform = `translateY(${scrollY * 0.2}px)`;
    card.style.transform = `translateY(${scrollY * 0.05}px)`;
});