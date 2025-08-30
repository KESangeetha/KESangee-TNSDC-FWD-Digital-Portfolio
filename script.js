// Smooth Scrolling for nav links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Back to Top Button
const backToTopButton = document.createElement('button');
backToTopButton.innerText = "↑ Top";
backToTopButton.id = "backToTop";
document.body.appendChild(backToTopButton);

// Style the button (or you can do this in CSS)
backToTopButton.style.position = 'fixed';
backToTopButton.style.bottom = '20px';
backToTopButton.style.right = '20px';
backToTopButton.style.padding = '10px 15px';
backToTopButton.style.border = 'none';
backToTopButton.style.background = '#007bff';
backToTopButton.style.color = 'white';
backToTopButton.style.cursor = 'pointer';
backToTopButton.style.borderRadius = '5px';
backToTopButton.style.display = 'none';
backToTopButton.style.zIndex = '1000';

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopButton.style.display = 'block';
  } else {
    backToTopButton.style.display = 'none';
  }
});

backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Optional: Basic Contact Form Validation (if you add a form)
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    const email = document.querySelector('#email');
    if (!email.value.includes('@')) {
      alert('Please enter a valid email address.');
      e.preventDefault();
    }
  });
}
