const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Highlight the nav link matching the section in view
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = '#' + entry.target.id;
    navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('href') === id);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(section => observer.observe(section));

// Contact form validation
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  feedback.className = 'form-feedback';

  if (!name || !email || !message) {
    feedback.textContent = 'Please fill in your name, email address, and message.';
    feedback.classList.add('error');
    return;
  }

  if (!emailRegex.test(email)) {
    feedback.textContent = 'Please enter a valid email address.';
    feedback.classList.add('error');
    return;
  }

  feedback.textContent = 'Thanks for your message! Feel free to reach out on GitHub or email as well.';
  feedback.classList.add('success');
  form.reset();
});
