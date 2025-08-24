window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if(window.scrollY > 50) {
    navbar.classList.add('bg-light', 'shadow-sm');
  } else {
    navbar.classList.remove('bg-light', 'shadow-sm');
  }
});
const categories = document.querySelectorAll('.category-card');
categories.forEach(card => {
  card.addEventListener('click', () => {
    alert(`You clicked ${card.textContent} category!`);
    // Here you can filter events based on category
  });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
const newsletterForm = document.querySelector('#newsletter form');
newsletterForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const emailInput = newsletterForm.querySelector('input[type="email"]');
  if(emailInput.value.trim() === '') {
    alert('Please enter your email.');
  } else {
    alert(`Thank you for subscribing, ${emailInput.value}!`);
    emailInput.value = '';
  }
});
