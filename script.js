document.addEventListener('DOMContentLoaded', () => {

  // Плавная прокрутка
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Анимации при скролле
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.hero__title, .hero__subtitle, .hero__cta, .advantage-card, .fade-in')
    .forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });

  // Модальное окно
  const modal = document.getElementById('planning-modal');
  const openBtns = document.querySelectorAll('#start-planning-btn, #start-planning-btn-bottom');
  const closeBtn = modal.querySelector('.modal__close');
  const overlay = modal.querySelector('.modal__overlay');
  const form = document.getElementById('planning-form');
  const errorEl = document.getElementById('planning-error');

  const openModal = () => {
    modal.classList.add('visible');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('visible');
    document.body.style.overflow = '';
    if (errorEl) errorEl.textContent = '';
  };

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('visible')) {
      closeModal();
    }
  });

  // Обработка формы в модалке
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const email = form.querySelector('#planning-email').value.trim();

      if (!email || !email.includes('@') || !email.includes('.')) {
        errorEl.textContent = !email ? 'Введите email' : 'Проверьте формат email';
        return;
      }

      alert('Отлично! Аккаунт создан — теперь можно планировать маршрут ✨\n(демо-реализация)');
      closeModal();
      form.reset();
    });
  }

  // Подписка в футере (простая валидация)
  const subscribeForm = document.getElementById('subscribe-form');
  const subscribeEmail = document.getElementById('subscribe-email');
  const subscribeError = document.getElementById('subscribe-error');

  if (subscribeForm) {
    subscribeForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = subscribeEmail.value.trim();

      if (!email || !email.includes('@')) {
        subscribeError.textContent = 'Введите корректный email';
        return;
      }

      alert('Спасибо за подписку! Скоро пришлём новости и акции 🌍');
      subscribeForm.reset();
      subscribeError.textContent = '';
    });
  }
});