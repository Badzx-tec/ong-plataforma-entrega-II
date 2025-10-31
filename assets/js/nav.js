document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu){
    navToggle.addEventListener('click', () => {
      const open = navMenu.getAttribute('data-open') === 'true';
      navMenu.setAttribute('data-open', String(!open));
      navToggle.setAttribute('aria-expanded', String(!open));
    });
  }

  // Dropdown
  document.querySelectorAll('.nav__item > button.nav__link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const item = e.currentTarget.closest('.nav__item');
      const expanded = item.getAttribute('aria-expanded') === 'true';
      // close others
      document.querySelectorAll('.nav__item[aria-expanded="true"]').forEach(it => {
        if (it !== item) it.setAttribute('aria-expanded','false');
      });
      item.setAttribute('aria-expanded', String(!expanded));
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav__item')){
      document.querySelectorAll('.nav__item[aria-expanded="true"]').forEach(it => it.setAttribute('aria-expanded','false'));
    }
  });
});