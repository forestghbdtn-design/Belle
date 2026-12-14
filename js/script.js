// Умная шапка
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  });
}

// Плавное появление
const reveals = document.querySelectorAll('.reveal');
if (reveals.length > 0) {
  const revealOnScroll = () => {
    reveals.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) el.classList.add('active');
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
}

// Мобильная панель
const mobileBar = document.getElementById('mobileBar');
if (mobileBar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) mobileBar.classList.add('visible');
    else mobileBar.classList.remove('visible');
  });
}

// Форма
const form = document.getElementById('bookingForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const success = document.getElementById('success');

    success.textContent = '';
    success.style.color = '#c0392b';

    if (nameInput.value.trim() === '') {
      success.textContent = 'Пожалуйста, введите имя';
      return;
    }
    if (phoneInput.value.trim() === '') {
      success.textContent = 'Пожалуйста, введите телефон';
      return;
    }

    success.textContent = 'Спасибо! Администратор свяжется с вами.';
    success.style.color = '#b08d6a';
    form.reset();
  });
}
