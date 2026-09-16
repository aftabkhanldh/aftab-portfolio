// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (window.scrollY / totalHeight) * 100;
  if (scrollProgress) scrollProgress.style.width = progress + "%";
}, { passive: true });

// ===== CURSOR GLOW (Desktop Only) =====
const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  updateActiveNav();
}, { passive: true });

// ===== MOBILE MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });
}

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");
const mobItems = document.querySelectorAll(".mob-item");

function updateActiveNav() {
  let current = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.id;
  });

  navItems.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === "#" + current) a.classList.add("active");
  });

  mobItems.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === "#" + current) a.classList.add("active");
  });
}

// ===== TYPEWRITER EFFECT (Hero Badge) =====
const roles = [
  "Cybersecurity Analyst",
  "Penetration Tester",
  "Malware Analyst",
  "AI Prompt Engineer",
  "Digital Polymath"
];

const typedRole = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!typedRole) return;
  const current = roles[roleIndex];

  if (isDeleting) {
    typedRole.textContent = current.substring(0, charIndex--);
  } else {
    typedRole.textContent = current.substring(0, charIndex++);
  }

  let delay = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === current.length + 1) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 500;
  }

  setTimeout(typeLoop, delay);
}

if (typedRole) {
  // Start after a small delay so it doesn't feel abrupt
  setTimeout(typeLoop, 800);
}

// ===== SKILL BARS ANIMATION =====
const skillFills = document.querySelectorAll(".skill-fill");

if (skillFills.length > 0) {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute("data-width");
        entry.target.style.width = width + "%";
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(fill => skillObserver.observe(fill));
}

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll("[data-count]");

function animateCounter(el) {
  const target = parseInt(el.getAttribute("data-count"));
  let count = 0;
  const step = target / 60;

  function update() {
    count += step;
    if (count < target) {
      el.textContent = Math.floor(count);
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }
  update();
}

if (counters.length > 0) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        animateCounter(entry.target);
        entry.target.dataset.done = "true";
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));
}

// ===== PARTICLES (Full Page) =====
const particleContainer = document.getElementById("particles");

if (particleContainer) {
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 20 : 45;

  function createParticle() {
    const p = document.createElement("div");
    p.classList.add("particle");

    const size = Math.random() * 2.5 + 1;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.left = Math.random() * 100 + "%";
    p.style.bottom = "-10px";
    p.style.animationDuration = (Math.random() * 12 + 10) + "s";
    p.style.animationDelay = Math.random() * 8 + "s";
    p.style.opacity = Math.random() * 0.5 + 0.3;

    // Random colors: mostly cyan, some purple
    if (Math.random() > 0.75) {
      p.style.background = "#a855f7";
      p.style.boxShadow = "0 0 8px #a855f7";
    }

    particleContainer.appendChild(p);

    // Cleanup after animation completes
    setTimeout(() => p.remove(), 24000);
  }

  // Initial batch
  for (let i = 0; i < particleCount; i++) {
    setTimeout(createParticle, i * 300);
  }

  // Continuous generation
  setInterval(createParticle, isMobile ? 900 : 500);
}

// ===== CONTACT FORM → WHATSAPP =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[name="name"]').value;
    const email = contactForm.querySelector('input[name="email"]').value;
    const subject = contactForm.querySelector('input[name="subject"]').value;
    const message = contactForm.querySelector('textarea[name="message"]').value;

    const text = "*New Message from Portfolio*%0A%0A*Name:* " + name +
                 "%0A*Email:* " + email +
                 "%0A*Subject:* " + subject +
                 "%0A%0A*Message:*%0A" + message;

    window.open("https://wa.me/918437519784?text=" + text, "_blank");
  });
}

// ===== PHOTO FALLBACK =====
const heroPhoto = document.querySelector(".hero-photo");
if (heroPhoto) {
  heroPhoto.addEventListener("error", function() {
    this.style.display = "none";
  });
}
