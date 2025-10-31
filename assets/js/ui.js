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