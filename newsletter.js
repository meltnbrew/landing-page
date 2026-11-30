const newsletterForm = document.querySelector('.newsletter-form');
const newsletterStatus = document.querySelector('.newsletter-status');

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  newsletterStatus.hidden = false;
});
