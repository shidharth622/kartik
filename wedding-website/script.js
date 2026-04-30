// Loader
const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hide");
  }, 600);
});

// Header Scroll Effect
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  navLinks.classList.toggle("active");
  document.body.classList.toggle("no-scroll");
});

// Close menu when link clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    navLinks.classList.remove("active");
    document.body.classList.remove("no-scroll");
  });
});
// Countdown Timer
// Wedding Date: 02 May 2026, 07:00 PM India Time (Sangeet Ceremony)
const weddingDate = new Date("2026-05-03T08:00:00+05:30").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(distance / day);
  const hours = Math.floor((distance % day) / hour);
  const minutes = Math.floor((distance % hour) / minute);
  const seconds = Math.floor((distance % minute) / second);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      threshold: 0.16,
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("active");
  });
}

// Gallery Lightbox
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const imagePath = item.getAttribute("data-full");
    lightboxImg.src = imagePath;
    lightbox.classList.add("active");
    document.body.classList.add("no-scroll");
  });
});

function closePreview() {
  lightbox.classList.remove("active");
  lightboxImg.src = "";
  document.body.classList.remove("no-scroll");
}

closeLightbox.addEventListener("click", closePreview);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closePreview();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("active")) {
    closePreview();
  }
});

// RSVP Form
const rsvpForm = document.getElementById("rsvpForm");
const formMessage = document.getElementById("formMessage");

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const phone = document.getElementById("guestPhone").value.trim();
  const guests = document.getElementById("guestCount").value;
  const selectedEvent = document.getElementById("guestEvent").value;
  const message = document.getElementById("guestMessage").value.trim();

  if (!name || !phone || !guests || !selectedEvent) {
    formMessage.textContent = "Please fill all required details.";
    formMessage.style.color = "#c65b2b";
    return;
  }

  if (phone.length < 10) {
    formMessage.textContent = "Please enter a valid phone number.";
    formMessage.style.color = "#c65b2b";
    return;
  }

  const rsvpData = {
    name: name,
    phone: phone,
    guests: guests,
    event: selectedEvent,
    message: message,
    submittedAt: new Date().toLocaleString(),
  };

  // Data browser ke localStorage me save hoga.
  // Backend nahi hai, isliye ye data server par nahi jayega.
  const oldData = JSON.parse(localStorage.getItem("weddingRSVP")) || [];
  oldData.push(rsvpData);
  localStorage.setItem("weddingRSVP", JSON.stringify(oldData));

  formMessage.textContent = `Thank you ${name}! Your RSVP has been submitted.`;
  formMessage.style.color = "#2d8a4d";

  rsvpForm.reset();

  setTimeout(() => {
    formMessage.textContent = "";
  }, 5000);
});

// If images are missing, show placeholder instead of broken image
const placeholderSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="650" viewBox="0 0 900 650">
  <rect width="900" height="650" fill="#fff0e6"/>
  <circle cx="450" cy="260" r="75" fill="#f6b27c" opacity="0.75"/>
  <rect x="230" y="365" width="440" height="28" rx="14" fill="#e77c45" opacity="0.85"/>
  <rect x="300" y="415" width="300" height="20" rx="10" fill="#c65b2b" opacity="0.55"/>
  <text x="450" y="505" text-anchor="middle" font-family="Arial" font-size="34" fill="#6f4a3a">
    Add Your Image Here
  </text>
</svg>
`;

const placeholderImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(placeholderSvg)}`;

document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    img.src = placeholderImage;
    img.classList.add("placeholder-img");
  });
});