document.addEventListener('DOMContentLoaded', () => {
  // 1. Мобильное бургер-меню
  const burgerBtn = document.querySelector('.header__burger');
  const headerNav = document.querySelector('.header__nav');

  if (burgerBtn && headerNav) {
    burgerBtn.addEventListener('click', () => {
      const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', !isExpanded);
      burgerBtn.classList.toggle('header__burger--active');
      headerNav.classList.toggle('header__nav--active');
      document.body.classList.toggle('page--lock'); // Запрет прокрутки при открытом меню
    });
  }

  // 2. Демонстрационный фильтр карточек
  const filterButtons = document.querySelectorAll('.filters__btn');
  const cards = document.querySelectorAll('.card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Переключаем активный класс у кнопок
      filterButtons.forEach(btn => btn.classList.remove('filters__btn--active'));
      button.classList.add('filters__btn--active');

      const filterValue = button.getAttribute('data-filter');

      cards.forEach(card => {
        const cardCategories = card.getAttribute('data-category').split(' ');
        
        if (filterValue === 'all') {
          card.style.display = 'flex';
        } else if (cardCategories.includes(filterValue)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});