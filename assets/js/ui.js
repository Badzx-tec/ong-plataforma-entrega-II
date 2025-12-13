// Toasts
function showToast(message, timeout=3000){
  const stack = document.querySelector('.toast-stack') || (() => {
    const s = document.createElement('div'); s.className = 'toast-stack'; document.body.appendChild(s); return s;
  })();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  stack.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(6px)'; }, timeout - 300);
  setTimeout(() => { t.remove(); }, timeout);
}

// Theme toggle
function toggleTheme(){
  const body = document.body;
  const isDark = body.classList.contains('dark');
  body.classList.toggle('dark', !isDark);
  localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  // Update button aria-label
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.setAttribute('aria-label', `Alternar tema (${!isDark ? 'escuro' : 'claro'})`);
}

// Load theme from localStorage
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  // Attach toggle
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.addEventListener('click', toggleTheme);
});

// Modais
function openModal(id){
  const backdrop = document.getElementById(id);
  if (backdrop){
    backdrop.style.display = 'grid';
    const dlg = backdrop.querySelector('.modal');
    dlg?.setAttribute('open','');
    dlg?.querySelector('[data-close]')?.focus();
  }
}
function closeModal(id){
  const backdrop = document.getElementById(id);
  if (backdrop){
    const dlg = backdrop.querySelector('.modal');
    dlg?.removeAttribute('open');
    backdrop.style.display = 'none';
  }
}
document.addEventListener('click', (e) => {
  if (e.target.matches('[data-modal-open]')){
    e.preventDefault(); openModal(e.target.getAttribute('data-modal-open'));
  }
  if (e.target.matches('[data-close]')){
    e.preventDefault(); const m = e.target.closest('.modal-backdrop'); if (m) closeModal(m.id);
  }
  if (e.target.classList.contains('modal-backdrop')){
    closeModal(e.target.id);
  }
});