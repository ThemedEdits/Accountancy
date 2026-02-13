// about.js – minor interactions for About page
// Mobile nav compatibility inherits from script.js, but we enhance team card effect

document.addEventListener('DOMContentLoaded', function() {
  // Set active nav state for About page
  const navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === 'about.html') {
      link.classList.add('active');
    }
  });

  // additional subtle animation: team cards on scroll? already via reveal.
  // Smooth scroll to anchors (if any on about page)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // Force reveal of elements if not triggered by Intersection Observer
  // (in case script loads after viewport)
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add('active');
    }
  });
});