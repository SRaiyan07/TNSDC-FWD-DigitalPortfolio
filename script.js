// Optional: Add scroll-triggered animations
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.fade-in');
  elements.forEach(el => {
    el.classList.add('visible');
  });

  // Contact form popup success logic
  const contactForm = document.getElementById('contactForm');
  const successPopup = document.getElementById('successPopup');
  const sendBtn = document.getElementById('sendBtn');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      successPopup.style.display = 'block';
      sendBtn.disabled = true;
      setTimeout(() => {
        successPopup.style.display = 'none';
        sendBtn.disabled = false;
        contactForm.reset();
      }, 2000);
    });
  }
});
