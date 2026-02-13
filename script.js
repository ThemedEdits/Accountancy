// script.js - EmailJS integration, form validation, mobile toggle, accordion, reveal animations

// 1. EmailJS initialization (public key)
(function initEmailJS() {
  emailjs.init("YOUR_PUBLIC_KEY"); // REPLACE WITH YOUR ACTUAL PUBLIC KEY
})();

// 2. Contact form validation & EmailJS send
const form = document.getElementById('consultationForm');
const formFeedback = document.getElementById('formFeedback');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // reset errors
  document.querySelectorAll('.error-message').forEach(el => el.innerText = '');

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();

  let isValid = true;

  if (name === '') {
    document.getElementById('nameError').innerText = 'Full name is required.';
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '' || !emailPattern.test(email)) {
    document.getElementById('emailError').innerText = 'Valid email is required.';
    isValid = false;
  }

  if (message === '') {
    document.getElementById('messageError').innerText = 'Please tell us about your needs.';
    isValid = false;
  }

  if (!isValid) return;

  // simulate EmailJS send (use actual template)
  const templateParams = {
    from_name: name,
    email: email,
    phone: phone || 'not provided',
    message: message,
    to_name: 'Sterling & Co. Team'
  };

  emailjs.send('service_xxxxxxx', 'template_xxxxxxx', templateParams)
    .then(function (response) {
      formFeedback.style.color = 'green';
      formFeedback.innerText = '✓ Thank you! Your message has been sent. We’ll reply within 4 hours.';
      form.reset();
    }, function (error) {
      formFeedback.style.color = 'red';
      formFeedback.innerText = 'Oops! Something went wrong. Please try again or call us.';
    });
});

// 3. Advanced Mobile Navbar Toggle
const mobileToggle = document.getElementById("mobileToggle");
const mainNav = document.querySelector(".main-nav");
const body = document.body;

mobileToggle.addEventListener("click", () => {
  mobileToggle.classList.toggle("active");
  mainNav.classList.toggle("nav-open");
  body.classList.toggle("no-scroll");
});

// close menu when link clicked
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    mobileToggle.classList.remove("active");
    mainNav.classList.remove("nav-open");
    body.classList.remove("no-scroll");
  });
});


// 4. FAQ accordion
const accordionHeaders = document.querySelectorAll('.accordion-header');
accordionHeaders.forEach(header => {
  header.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true' ? false : true;
    this.setAttribute('aria-expanded', expanded);
    const content = this.nextElementSibling;
    if (expanded) {
      content.style.maxHeight = content.scrollHeight + 'px';
    } else {
      content.style.maxHeight = 0;
    }
    // rotate icon (handled by CSS)
  });
});
// Initialize all collapsed
document.querySelectorAll('.accordion-content').forEach(el => el.style.maxHeight = 0);


// 6. Smooth navigation for CTA and internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 5. Advanced Reveal on Scroll (multi-direction)
const revealItems = document.querySelectorAll(`
  .reveal,
  .reveal-left,
  .reveal-right,
  .reveal-top,
  .reveal-bottom,
  .reveal-zoom
`);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-active');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
});

revealItems.forEach(el => revealObserver.observe(el));


// reveal if already visible on load
window.addEventListener('load', () => {
  revealItems.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('reveal-active');
    }
  });
});




window.addEventListener("scroll", () => {
  const header = document.querySelector(".sticky-header");
  if (window.scrollY > 30) {
    header.style.padding = "1rem 0";
  } else {
    header.style.padding = "1rem 0";
  }
});
