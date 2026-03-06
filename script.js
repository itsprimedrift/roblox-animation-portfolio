const sections = document.querySelectorAll('.section-reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

sections.forEach((section, index) => {
  section.style.transitionDelay = `${index * 70}ms`;
  observer.observe(section);
});

const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

submitBtn?.addEventListener('click', () => {
  formMessage.textContent = 'Inquiry sent. I will reply within 24 hours.';
});
